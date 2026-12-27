/* Übungen für We(x) Chat (Technik: wexhainis-stundentracker/core/demo/). Bei Änderungen an der Oberfläche hier mitziehen. */
const ME = 'DEMO_ME', DM = 'd_DEMO_ME_u_max', GR = 'grp_uebung';
export function seed() {
  const t = Date.now(), m = 60e3, msg = (by, name, ago, text, o) => Object.assign({ by, name, t: t - ago * m, kind: 'text', text }, o);
  const last = (x, mid) => ({ t: x.t, by: x.by, name: x.name, text: x.kind === 'poll' ? 'Umfrage: ' + x.text : x.text, kind: x.kind, mid });
  const a1 = msg('u_max', 'Max Beispiel', 12, 'Hallo Lena! Kommst du am Samstag mit zum Umzug?'), g1 = msg('u_tom', 'Tom Muster', 50, 'Servus zusammen!'), g2 = msg('u_sophie', 'Sophie Probe', 45, 'Wann sollen wir uns treffen?', { kind: 'poll', opts: ['13:00 Uhr', '13:30 Uhr', '14:00 Uhr'], votes: { u_tom: [1], u_sophie: [1] }, multi: false }),
    n1 = msg('u_mod', 'Vorstand (Beispiel)', 180, 'Am Freitag ist Mitgliederversammlung, 20 Uhr im Vereinsheim.'), c1 = msg('u_sophie', 'Sophie Probe', 300, 'Wer hat meine Handschuhe gefunden?');
  const mem = { u_max: 'Max Beispiel', u_tom: 'Tom Muster', u_sophie: 'Sophie Probe', u_mod: 'Vorstand (Beispiel)', [ME]: 'Lena Müller' };
  return { users: { [ME]: { name: 'Lena Müller', email: 'du@uebung.example', chat: true, mnr: 79, grp: 'g1' } }, config: { groups: { list: [{ id: 'g1', name: 'Aktive' }] } }, chatcfg: { main: { admins: ['u_mod'] } },
    chatDir: Object.fromEntries(Object.entries(mem).map(([u, name]) => [u, { name, grp: 'g1', t: 1 }])), chatState: { [ME]: { read: { all: t, ann: t - 200 * m, [GR]: t - 60 * m }, mute: {} } },
    chats: { [DM]: { type: 'dm', members: [ME, 'u_max'], t: 1, by: 'u_max', last: last(a1, 'a1') }, [GR]: { type: 'group', name: 'Busfahrt Samstag', members: [ME, 'u_max', 'u_tom', 'u_sophie'], admins: ['u_tom'], t: 1, by: 'u_tom', last: last(g2, 'g2') },
      all: { type: 'chan', grp: 'all', name: 'Alle Mitglieder', t: 1, last: last(c1, 'c1') }, ann: { type: 'ann', name: 'Ankündigungen', t: 1, last: last(n1, 'n1') } },
    ['chats/' + DM + '/msgs']: { a1 }, ['chats/' + GR + '/msgs']: { g1, g2 }, 'chats/all/msgs': { c1 }, 'chats/ann/msgs': { n1 } };
}
export function tracks({ $, get, vals, put, vis, first, overlay }) {
  const cur = () => { const a = $('#cBar') && document.querySelector('[data-cid]'); return a ? a.dataset.cid : ''; };
  const msgs = c => vals('chats/' + c + '/msgs'), mine = c => msgs(c).filter(x => x.by === ME && !x.del);
  // Weg in einen Chat: falscher Chat offen → zurück, falscher Reiter → Reiter, sonst die Zeile
  const to = (cid, v) => () => { if (cur() === cid) return null; const z = first('.crow[data-id="' + cid + '"]'); return z || (cur() && first('[data-a=back]')) || first('#nav [data-v=' + v + ']:not(.on)'); };
  const write = () => { const x = $('#cTx'); return x && x.value.trim() ? first('#cGo') : first('#cTx'); };
  const say = (id, text) => { const x = { by: 'u_max', name: 'Max Beispiel', t: Date.now(), kind: 'text', text }; put('chats/' + DM + '/msgs', id, x); put('chats', DM, { last: { t: x.t, by: x.by, name: x.name, text, kind: 'text', mid: id } }, true); };
  let wait = 0;
  return { member: { steps: [
    { t: 'Willkommen', say: 'Du bist hier als <b>Lena Müller</b> angemeldet. Alle Personen und Nachrichten sind erfunden, und nichts wird wirklich verschickt.', ok: () => true },
    { t: 'Chat öffnen', say: 'Max hat dir geschrieben. Die Zahl zeigt ungelesene Nachrichten. Tippe auf den Chat mit <b>Max Beispiel</b>.', hl: [to(DM, 'chats')], ok: () => cur() === DM },
    { t: 'Antworten', say: 'Tippe unten ins Feld, schreibe eine <b>Nachricht</b> und tippe auf den Senden-Knopf. Die Haken zeigen: gesendet, zugestellt, gelesen (blau).', low: 'Schreibe etwas und tippe auf den Senden-Knopf.', hl: [to(DM, 'chats'), write], ok: () => mine(DM).length > 0 },
    { t: 'Reagieren', say: '<b>Halte die Nachricht von Max gedrückt</b> (am PC: Rechtsklick) und wähle ein Symbol, zum Beispiel 👍.', low: 'Wähle ein Symbol.', tick: () => { if (!get('chats/' + DM + '/msgs', 'a2') && !wait) wait = setTimeout(() => say('a2', 'Super, ich halte dir einen Platz frei! 🐝'), 1200); },
      hl: [() => overlay() ? first('#mB [data-re]') : null, to(DM, 'chats'), '#cList .msg:not(.me)'], ok: () => msgs(DM).some(x => (x.re || {})[ME]) },
    { t: 'Auf eine Nachricht antworten', say: 'Halte eine Nachricht von Max gedrückt und wähle <b>Antworten</b> (oder wische sie nach rechts). Schreibe etwas und sende es. Max sieht dann, worauf du dich beziehst.', low: 'Tippe auf „Antworten“ bzw. schreibe deine Antwort und sende sie.',
      hl: [() => overlay() ? first('#mB [data-ma=reply]') : null, to(DM, 'chats'), () => vis('[data-a=replyX]') ? write() : first('#cList .msg:not(.me)')], ok: () => mine(DM).some(x => x.reply) },
    { t: 'Umfrage in der Gruppe', say: 'Gehe zurück und öffne die Gruppe <b>Busfahrt Samstag</b>. Sophie fragt, wann ihr euch trefft: Tippe auf eine Antwort.', hl: [to(GR, 'chats'), '[data-a=vote]'], ok: () => ((get('chats/' + GR + '/msgs', 'g2') || {}).votes || {})[ME] !== undefined },
    { t: 'Chat stummschalten', say: 'Zu viele Meldungen? Tippe in der Gruppe oben auf den <b>Namen</b> und schalte <b>Stummschalten</b> ein. Die Nachrichten kommen weiter an, dein Handy bleibt aber ruhig.', low: 'Schalte „Stummschalten“ ein.', hl: [() => overlay() ? first('.vrow') : null, to(GR, 'chats'), '.cbar .ti'], ok: () => !!((get('chatState', ME) || {}).mute || {})[GR] },
    { t: 'Ankündigungen', say: 'Schließe das Fenster und gehe zurück. Unter <b>Kanäle</b> findest du die Vereinskanäle. Öffne <b>Ankündigungen</b>: Dort schreiben nur die Moderatoren, alle lesen mit.', low: 'Schließe das Fenster.', hl: [() => overlay() ? first('#acX') : null, to('ann', 'chan')], ok: () => cur() === 'ann' && !overlay() },
    { t: 'Neuen Chat beginnen', say: 'Gehe zurück zu <b>Chats</b>, tippe auf <b>＋ Neu</b> → <b>Neuer Chat</b> und wähle <b>Sophie Probe</b>.', low: 'Wähle Sophie Probe.', hl: [() => overlay() ? first('[data-dm=u_sophie]') : null, () => first('#pm.open [data-a=newChat]') || first('[data-a=pm]'), () => (cur() && first('[data-a=back]')) || first('#nav [data-v=chats]:not(.on)')], ok: () => !!get('chats', 'd_DEMO_ME_u_sophie') },
    { t: 'Geschafft! 🎉', say: 'Im Chat gibt es noch mehr: Fotos aufnehmen (Kamera), Sprachnachrichten (Mikrofon), Galerie, Standort, Umfragen, Veranstaltungen (＋), Emojis und Sticker (Smiley), „Später senden“ (Uhr) und Text formatieren (<b>Aa</b> im Eingabefeld). Einzel- und Gruppenchats lesen nur die Mitglieder des Chats. Tippe auf <b>Übung beenden</b>, dann bist du wieder in der echten App.', ok: () => true }
  ] } };
}
