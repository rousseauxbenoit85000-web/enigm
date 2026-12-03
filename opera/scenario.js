const actions = {
  '582': ['La trappe est ouverte.', [1,2,3], [4,5,6,7,8,9,10], [1,2,3]],
  '641': ['Le tiroir est ouvert.', [5,6,7], [11,12,13], [5,6,7]],
  '274': ['Le coffret est ouvert.', [11,12,13], [17,18], [11,12,13]],
  '935': ['Le casier est ouvert.', [14,15,16], [19,20], [14,15,16]],
  '4182': ['Le passage vers la galerie est ouvert.', [22,23,24], [28,29,30], [22,23,24]],
  '736': ['Le portail de la galerie est ouvert.', [28,29,30], [34,35,36], [28,29,30]],
  '506': ['La boîte des loges est ouverte.', [31,32,33], [37,38,39], [31,32,33]],
  '249': ['Élise est libre.', [34,35,36], [40,41,42], [34,35,36]],
  '813': ['La copie certifiée a été retrouvée.', [37,38,39], [43,44,45], [37,38,39]],
  '7254': ['Sortie ouverte. Victoire !', [42,45], [50], [42,45,46,47,48,49]],
  '08+10': ['La remise est ouverte.', [8,9,10], [14,15,16], [8,9,10]],
  '17+19': ['La porte sous la scène est ouverte.', [17,18,19], [21,22,23,24,25,26,27], [4,17,18,19,20]],
  '25+27': ['Les archives sont ouvertes.', [25,26,27], [31,32,33], [25,26,27]],
  '40+43': ['La copie certifiée est dans l’étui d’Élise.', [40,43,44], [46,47,48,49], [21,40,41,43,44]]
};
const hints = [
  '', 'Comparez le billet au texte du livret.', 'Relevez la réplique barrée entière.', 'Cherchez la même réplique dans le tableau. La correction manuscrite prime.',
  'Le bureau et la remise sont deux pistes. Il faudra réunir leurs découvertes.', 'Classez les trois noms du poste le plus ancien au plus récent.', 'Rapprochez chaque nom du chiffre sur son insigne.', 'L’ordre vient du tableau de service, les chiffres des insignes.',
  'La lettre B permet de retrouver le bon outil.', 'Repérez l’outil dessiné sur la ligne B.', 'Les deux dents correspondent aux deux trous de la serrure.', 'Lisez les symboles dans leur ordre sur le rail.', 'Changez seulement le premier symbole.', 'Convertissez chaque symbole avec la légende du coffret.',
  'Repérez le casier qui se trouve derrière le portant.', 'Le billet décrit un emplacement. Le plan donne la lettre du casier.', 'Relevez le nombre associé à la lettre trouvée sur le plan.',
  'Les deux encoches donnent le sens de l’assemblage.', 'Les deux pièces portent une étoile et un croissant. Faites correspondre ces repères.', 'Présentez la plaque au plan gravé dans le sens des symboles.', 'Lisez qui signe l’ordre et quel accès il condamne.',
  'Les archives et la galerie constituent deux pistes. Conservez le registre si vous le retrouvez.', 'Chaque décor correspond à un seul chiffre.', 'Placez l’Hermine immédiatement avant la Lyre.', 'La Clé est dernière. La Lyre précède la Rose.', 'Observez à la fois la forme et la profondeur de l’empreinte.', 'Une empreinte profonde exige un adaptateur long, de la même forme.', 'Comparez la tête carrée et la longueur au loquet.',
  'Chaque trajet donne trois chiffres dans l’ordre des flèches.', 'Éliminez les accès bloqués ou murés.', 'Lisez le trajet de la seule voie ouverte.', 'Comparez les nombres secteur par secteur avec les duplicatas.', 'Cherchez le secteur dont le total encaissé dépasse le total déclaré.', 'Chaque secteur a sa propre boîte. Utilisez celui qui présente un écart.',
  'Chaque commande doit être utilisée une fois. Lisez les deux indications de sécurité.', 'Établissez la tension avant de toucher au frein. Le verrou passe en dernier.', 'Le voyant éteint confirme que la tension est à établir d’abord.',
  'Éliminez les folios annulés ou portant le mauvais cachet.', 'Le folio doit être en vigueur, porter le cachet cuivre et correspondre aux ventes encaissées.', 'Le total indiqué sur la souche permet de départager les folios.',
  'Le cachet de la copie doit apparaître dans la fenêtre de l’étui.', 'Élise veut remettre elle-même la preuve et doit quitter la galerie.', 'Conservez les trois lieux dans l’ordre où Élise les nomme.', 'Le cachet rond se place face à la fenêtre de l’étui.', 'La preuve et Élise doivent rejoindre la sortie de service côté jardin.',
  'La correction du chef de plateau l’emporte sur le cahier pour la passerelle.', 'Pour chaque lieu du trajet, croisez son nom avec le signal autorisé.', 'Les lieux sont les lignes, les signaux sont les colonnes.', 'Appliquez la correction la plus récente avant de lire la table.', 'Gardez uniquement les unités de la somme des trois chiffres.', 'La remise du folio à l’inspectrice conclut la partie.'
];
function newSession(now) {
  return { deadline: now + 45 * 60000, done: [], won: false, last: '' };
}
function inventory(session) {
  const obtained = new Set([1, 2, 3]);
  const discarded = new Set();
  for (const key of session.done) {
    actions[key][2].forEach(card => obtained.add(card));
    actions[key][3].forEach(card => discarded.add(card));
  }
  const active = [...obtained].filter(card => !discarded.has(card)).sort((a, b) => a - b);
  return [active, [...discarded].sort((a, b) => a - b)];
}
function validate(session, mode, value, now) {
  if (!session || session.won || now >= session.deadline) return { error: 'La partie est terminée.' };
  const digits = value.replace(/[\s+]/g, '');
  let key = digits;
  if (mode === 'combine') {
    if (!/^\d{4}$/.test(digits)) return { error: 'Saisissez deux numéros de carte sur deux chiffres.' };
    key = [digits.slice(0, 2), digits.slice(2)].sort().join('+');
  } else if (digits === '2527' || digits === '2725') {
    key = '25+27';
  }
  if (!Object.prototype.hasOwnProperty.call(actions, key)) {
    return { error: mode === 'combine' ? 'Combinaison incorrecte.' : 'Code incorrect.' };
  }
  if (session.done.includes(key)) return { key, session: { ...session, last: key } };
  const [active] = inventory(session);
  if (!actions[key][1].every(card => active.includes(card))) return { error: 'Cette étape n’est pas encore accessible.' };
  const done = [...session.done];
  if (key === '7254' && !done.includes('40+43')) {
    if (!actions['40+43'][1].every(card => active.includes(card))) return { error: 'Cette étape n’est pas encore accessible.' };
    done.push('40+43');
  }
  done.push(key);
  return { key, session: { ...session, done, won: key === '7254', last: key } };
}
