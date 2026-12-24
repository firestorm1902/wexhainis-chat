# Gewichte als int8 je Kanal + Skala speichern; Cast+Mul rechnet sie beim Laden (einmal, Constant Folding) auf float32 zurück.
import onnx, numpy as np, sys
from onnx import numpy_helper as nh, helper as h, TensorProto as T
EMB='model.decoder.embed_tokens.weight_merged_0'; PRJ='onnx::MatMul_1286_merged_0'
def use(g,r):
    for n in g.node:
        for a in n.attribute:
            if a.type==5: use(a.g,r)
        for k,x in enumerate(n.input): r.setdefault(x,set()).add((n.op_type,k))
    return r
def gather(g):
    out=[]; c=0
    for n in g.node:
        for a in n.attribute:
            if a.type==5: c+=gather(a.g)
        if n.op_type=='Gather' and n.input[0]==EMB:   # Worttabelle nur einmal: Spalten der Ausgabematrix lesen
            o=n.output[0]; i=n.input[1]
            out+=[h.make_node('Gather',[PRJ+'_q',i],[o+'_a'],name=o+'_a',axis=1),h.make_node('Cast',[o+'_a'],[o+'_b'],name=o+'_b',to=T.FLOAT),h.make_node('Gather',[PRJ+'_s',i],[o+'_c'],name=o+'_c',axis=1),h.make_node('Mul',[o+'_b',o+'_c'],[o+'_d'],name=o+'_d'),h.make_node('Transpose',[o+'_d'],[o],name=o+'_e',perm=[1,2,0])]; c+=1
        else: out.append(n)
    del g.node[:]; g.node.extend(out); return c
def pack(src,dst):
    m=onnx.load(src); G=m.graph; U=use(G,{}); pre=[]; keep=[]; print('Gather',gather(G))
    for i in G.initializer:
        if i.name==EMB: continue
        a=nh.to_array(i)
        if a.dtype!=np.float32 or a.ndim<2 or a.size<20000: keep.append(i); continue
        ops={o for o,_ in U.get(i.name,())}; ax=tuple(range(1,a.ndim)) if ops=={'Conv'} else (0,) if a.ndim==2 else (a.ndim-1,)
        s=np.maximum(np.abs(a).max(axis=ax,keepdims=True)/127,1e-12).astype(np.float32); q=np.clip(np.round(a/s),-127,127).astype(np.int8)
        keep+= [nh.from_array(q,i.name+'_q'),nh.from_array(s,i.name+'_s')]
        pre+= [h.make_node('Cast',[i.name+'_q'],[i.name+'_f'],name=i.name+'_f',to=T.FLOAT),h.make_node('Mul',[i.name+'_f',i.name+'_s'],[i.name],name=i.name+'_m')]
    old=list(G.node); del G.node[:]; G.node.extend(pre+old); del G.initializer[:]; G.initializer.extend(keep); onnx.checker.check_model(m); onnx.save(m,dst); print(dst,len(pre)//2)
pack('src/encoder_model.onnx','m/de/onnx/encoder_model_quantized.onnx'); pack('src/decoder_model_merged.onnx','m/de/onnx/decoder_model_merged_quantized.onnx')
