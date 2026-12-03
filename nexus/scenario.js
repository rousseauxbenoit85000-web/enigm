const scenario = {
    duration: 60 * 60 * 1000,
    cardCount: 40,
    codes: new Set(['7314', '4286', '3952', '8163', '6408', '5729']),
    pairs: new Set(['3+4', '5+6', '12+13', '14+15', '17+18', '22+23', '24+25', '32+33', '34+35', '36+37']),

    hints: {
        7: 'Repérez l’ordre des symboles avant de saisir le code du terminal.',
        16: 'Observez les quatre symboles du schéma de la carte 16.',
        19: 'Comparez les besoins des archives, de la sécurité et du coffre. Répartissez toute l’énergie disponible.',
        26: 'Observez les quatre miroirs de la carte 26 et le récepteur central.',
        28: 'Associez les trois indications de la carte 27 aux faces affichées devant, au-dessus et à droite.',
        30: 'Lisez la première lettre de chaque ligne.',
        38: 'Suivez les symboles du message des Anciens dans leur ordre, de K-47 au Sanctuaire.'
    }
};

const digits = Array.from({length: 10}, (_, n) => String(n));
const symbols = ['△', '⊙', '✧', '⬡'];
const slopes = ['╱', '╲'];
const machines = {
    '07': { title: 'Terminal', controls: [...Array.from({length: 4}, (_, i) =>
        ['Symbole ' + (i + 1), symbols]), ...Array.from({length: 4}, (_, i) =>
        ['Chiffre ' + (i + 1), digits])], answer: '△⊙✧⬡7314' },
    '16': { title: 'Réparation de M-7', controls: Array.from({length: 4}, (_, i) =>
        ['Chiffre ' + (i + 1), digits]), answer: '3952' },
    '19': { title: 'Distribution énergétique', energy: true, labels: [
        'Archives', 'Sécurité', 'Coffre'
    ] },
    '26': { title: 'Cristaux d’Astralite', controls: Array.from({length: 4}, (_, i) =>
        ['M' + (i + 1), slopes]), answer: '╱╱╲╲' },
    '28': { title: 'Orientation du Nexus', controls: [
        ['Axe', ['Horizontal', 'Vertical']], ['Rotation', ['90°', '180°', '270°']]
    ], answer: 'Horizontal180°' },
    '38': { title: 'Navigation', controls: [
        ...[
            ['Nemor', 'Sanctuaire', 'Orion', 'K-47', 'Veyra'],
            ['Veyra', 'Orion', 'K-47', 'Sanctuaire', 'Nemor'],
            ['Orion', 'K-47', 'Veyra', 'Sanctuaire', 'Nemor'],
            ['Sanctuaire', 'Orion', 'Nemor', 'Veyra', 'K-47'],
            ['K-47', 'Nemor', 'Sanctuaire', 'Veyra', 'Orion']
        ].map((destinations, i) => ['Étape ' + (i + 1), destinations]),
        ['Carburant', Array.from({length: 13}, (_, i) => i + '/12')]
    ], answer: 'K-47VeyraNemorOrionSanctuaire12/12' }
};
const cardActions = {
    code: {
        '7314': { take: [9], discard: [8] },
        '4286': { take: [11], discard: [1, 2, 9, 10] },
        '3952': { take: [21], discard: [11, 20] },
        '8163': { take: [31], discard: [21, 29] },
        '5729': { discard: [31, 39] },
        '6408': { discard: [27, 40] }
    },
    pair: {
        '3+4': { message: 'Identification validée. Séquence du terminal : 73••.' },
        '5+6': { message: 'Alimentation rétablie. Séquence du terminal : ••14.' },
        '12+13': { message: 'Connexion établie.' },
        '14+15': { message: 'Alimentation rétablie.' },
        '17+18': { message: 'Réacteur activé.' },
        '22+23': { message: 'Cristal installé.' },
        '24+25': { message: 'Prisme activé.' },
        '32+33': { message: 'Propulsion activée.' },
        '34+35': { message: 'Identité du vaisseau modifiée.' },
        '36+37': { message: 'Navigateur subspatial accessible.', take: [38] }
    },
    machine: {
        '07': { discard: [7], message: 'Terminal déverrouillé. Code du casier : 7314.' },
        '16': { take: [17], discard: [16], message: 'M-7 réactivé. Archives = 2 × Sécurité. Coffre = Sécurité + 10 points.' },
        '19': { discard: [19], message: 'Distribution énergétique activée. Code de la chambre forte : 3952.' },
        '26': { take: [27, 28, 30], discard: [26], message: 'Cristaux synchronisés. Le Nexus et le message des Anciens sont accessibles.' },
        '28': { discard: [28], message: 'Nexus activé. Code du passage de secours : 8163.' },
        '38': { discard: [30, 38], message: 'Navigation validée. Code de décollage : 6408.' }
    }
};

function resolutionText(message, {take, discard} = {}) {
    const lines = [message];
    const format = cards => cards.map(card => String(card).padStart(2, '0')).join(', ');
    if (take?.length) lines.push('À prendre : ' + format(take));
    if (discard?.length) lines.push('À défausser : ' + format(discard));
    return lines.join('\n');
}
const hintDetails = {
    2: ['Repérez les références sur cette carte.', 'Les symboles servent au terminal.'],
    7: ['La carte 02 contient des repères pour le terminal.', 'Saisissez △, ⊙, ✧, ⬡ puis 7314.'],
    9: ['Examinez le marquage de la clé.', 'Le numéro après K47 est le code.', 'Saisissez 4286.'],
    16: ['Lisez le schéma ligne par ligne. Correspondance : ◇ = 2 · □ = 9 · ○ = 5 · △ = 3.', 'Saisissez 3952.'],
    19: ['Les archives demandent deux fois la part de la sécurité. Le coffre demande 10 points de plus que la sécurité.', 'Archives 45 %, sécurité 22,5 %, coffre 32,5 %.'],
    26: ['Orientez les deux miroirs de gauche vers le récepteur central, et les deux miroirs de droite vers ce même récepteur.', 'M1 ╱, M2 ╱, M3 ╲, M4 ╲.'],
    28: ['Un demi-tour correspond à 180°.', 'Axe horizontal, rotation de 180°.'],
    30: ['Les initiales forment quatre chiffres écrits en toutes lettres.', 'HUIT UN SIX TROIS donne 8163.'],
    31: ['Relevez le numéro du hangar et celui du vaisseau.', 'Placez le numéro du hangar avant celui du vaisseau.', '57 suivi de 29 donne 5729.'],
    38: ['Partez de K-47, terminez au Sanctuaire et vérifiez le carburant total. Repères : △ Nemor · ✧ Orion · ☾ Veyra.', 'K-47 → Veyra → Nemor → Orion → Sanctuaire. Carburant : 12/12.'],
    39: ['Retrouvez les numéros du hangar et du vaisseau sur la carte 31.',
        'Saisissez le numéro du hangar avant celui du K-29.',
        'Le hangar 57 et le vaisseau 29 donnent 5729.'],
    40: ['Vérifiez que le hangar est ouvert et que la trajectoire a été validée.',
        'Le navigateur subspatial de la carte 38 révèle le dernier code.',
        'Saisissez 6408 après avoir validé la navigation et ouvert le hangar.']
};
// Required completed actions, independent of the physical cards in hand.
const prerequisites = {
    'p:3+4': [], 'p:5+6': [],
    'm:07': [], 'c:7314': ['m:07'], 'c:4286': ['c:7314'],
    'p:12+13': ['c:4286'], 'p:14+15': ['c:4286'],
    'm:16': [], 'p:17+18': ['m:16'],
    'm:19': [], 'c:3952': ['m:19'],
    'p:22+23': ['c:3952'], 'p:24+25': ['c:3952'],
    'm:26': [], 'm:28': [], 'c:8163': ['m:28'],
    'p:32+33': ['c:8163'], 'p:34+35': ['c:8163'], 'p:36+37': ['c:8163'],
    'm:38': [],
    'c:5729': ['p:32+33', 'p:34+35', 'm:38'],
    'c:6408': ['m:38', 'c:5729']
};
