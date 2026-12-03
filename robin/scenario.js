// Robin des Bois V1.7 — référentiel des cartes validées. Aucun inventaire physique.
const SCENARIO={duration:40,cardCount:45,codes:['428','163','7294','369'],combinations:{'3+4':7,'12+13':25,'19+20':39,'11+21':32},machines:[
{id:6,name:'Roues de Sherwood',answer:['Soleil','Cerf','Chêne','Lune'],options:['Soleil','Cerf','Chêne','Lune','Couronne','Fleur de lys'],hints:['Relisez les indications de la carte 07. Seuls les quatre symboles cités sont utiles.','Le soleil précède le cerf, puis vient le chêne. La lune ferme la marche.','De gauche à droite : Soleil, Cerf, Chêne, Lune.']},
{id:16,name:'Tournoi des archers',answer:[2,3,4,5],hints:['Numérotez les cinq zones du centre vers l’extérieur. Le centre doit rester vide.','La blanche est en zone 2, la verte deux zones plus loin ; la bleue s’intercale.','Blanche : 2, bleue : 3, verte : 4, rouge : 5.']},
{id:24,name:'Engrenages',answer:[8,16,24],options:[8,12,16,20,24],hints:['Comparez les nombres de dents des cinq roues aux inscriptions de la carte 22.','La plus petite possède 8 dents ; la deuxième en a deux fois plus.','De gauche à droite : 8, 16, 24 dents (8 + 16).']},
{id:40,name:'Balance du trésor',answer:{left:[5,8],right:[3,15,18]},options:[3,5,8,15,18],hints:['Il y a déjà 23 livres à gauche. Placez exactement deux poids à gauche et trois à droite.','Le total des deux plateaux doit être identique : 36 livres chacun.','À gauche : 5 et 8. À droite : 3, 15 et 18.']}
],transitions:{
'combo:3+4':{take:[7]},
'machine:6':{take:[8],discard:[6,7]},
'combo:12+13':{take:[25],discard:[8]},
'machine:16':{take:[17],discard:[15,16,25]},
'combo:19+20':{take:[39]},
'machine:24':{take:[14],discard:[22,23,24]},
'code:428':{take:[28],discard:[18,26]},
'combo:11+21':{take:[32]},
'code:163':{take:[33],discard:[11,21,28,30,32]},
'code:7294':{take:[36],discard:[33,35]},
'machine:40':{take:[41],discard:[27,38,40]},
'code:369':{take:[44],discard:[42,43],victory:true}
},hints:{
  "1": [
    "Lisez le message de départ.",
    "Robin doit rejoindre ses compagnons à Sherwood.",
    "Récupérez la carte 02."
  ],
  "2": [
    "Deux compagnons ou objets vous aideront à commencer.",
    "Suivez le bandeau vert du campement.",
    "Prenez 03 et 04, puis défaussez 01."
  ],
  "3": [
    "Frère Tuck possède une clé.",
    "Cherchez la sacoche portant un cadenas et un + bleu.",
    "Combinez 03 et 04 pour obtenir 07."
  ],
  "4": [
    "Le cadenas de la sacoche nécessite une clé.",
    "Frère Tuck, carte 03, possède cette clé.",
    "Combinez 03 et 04 pour obtenir 07."
  ],
  "5": [
    "Le vieux chêne cache un mécanisme à quatre roues.",
    "Le parchemin 07 indique l’ordre des symboles.",
    "Prenez 06 et ouvrez la machine 06 ; gardez 07."
  ],
  "6": [
    "Relisez le parchemin 07.",
    "Le soleil précède le cerf, puis vient le chêne ; la lune termine.",
    "De gauche à droite : Soleil, Cerf, Chêne, Lune."
  ],
  "7": [
    "Le texte du parchemin donne un ordre précis.",
    "Le soleil précède le cerf et le chêne suit immédiatement le cerf.",
    "Prenez 05. Pour la machine 06 : Soleil, Cerf, Chêne, Lune."
  ],
  "8": [
    "Marianne vous indique un rendez-vous et une cachette.",
    "Une cape de marchand vous aidera à entrer à Nottingham.",
    "Récupérez la carte 09."
  ],
  "9": [
    "La cape sert de déguisement.",
    "Elle permet à Robin de passer inaperçu dans le village.",
    "Récupérez la carte 10."
  ],
  "10": [
    "Un marchand cherche à attirer votre attention.",
    "Suivez le bandeau vert du village.",
    "Prenez 31 et défaussez 09."
  ],
  "11": [
    "Observez le pictogramme + bleu de Petit Jean.",
    "Cherchez un objet qui permet d’éclairer la cellule : la torche 21.",
    "Combinez 11 et 21 pour obtenir 32."
  ],
  "12": [
    "L’invitation autorise l’accès au tournoi.",
    "Présentez-la au garde du terrain, carte 13.",
    "Combinez 12 et 13 pour obtenir 25."
  ],
  "13": [
    "Le garde contrôle les invitations.",
    "Cherchez l’invitation au tournoi, carte 12.",
    "Combinez 12 et 13 pour obtenir 25."
  ],
  "14": [
    "Le plan de Marianne vous guide vers les geôles.",
    "Il faudra une source de lumière et le registre des gardes.",
    "Récupérez 21 et 26 ; gardez le plan 18."
  ],
  "15": [
    "Numérotez les zones de la cible du centre vers l’extérieur.",
    "Le centre reste vide ; blanche en 2, verte en 4.",
    "Machine 16 : blanche 2, bleue 3, verte 4, rouge 5."
  ],
  "16": [
    "Utilisez les règles de la carte 15 et les flèches 25.",
    "Le centre est vide ; la bleue se place entre la blanche et la verte.",
    "Blanche 2, bleue 3, verte 4, rouge 5."
  ],
  "17": [
    "Marianne vous confie un plan des souterrains.",
    "Le passage secret commence par un puits abandonné.",
    "Récupérez la carte 18."
  ],
  "18": [
    "Repérez les animaux et les nombres du plan.",
    "Croisez avec le registre 26, en partant du puits vers les geôles.",
    "Cerf 4, Loup 2, Renard 8 : code 428."
  ],
  "19": [
    "Le puits est trop profond pour descendre seul.",
    "Récupérez la corde 20 et utilisez-la avec le puits.",
    "Combinez 19 et 20 pour obtenir 39."
  ],
  "20": [
    "La corde permet de descendre dans un lieu profond.",
    "Le vieux puits porte le + bleu compatible.",
    "Combinez 19 et 20 pour obtenir 39."
  ],
  "21": [
    "La torche porte un + rouge.",
    "Elle permet d’éclairer la cellule de Petit Jean, carte 11.",
    "Combinez 11 et 21 pour obtenir 32."
  ],
  "22": [
    "Les inscriptions décrivent trois roues.",
    "La première est la plus petite ; la deuxième possède deux fois ses dents.",
    "Machine 24 : 8, 16 et 24 dents, dans cet ordre."
  ],
  "23": [
    "Comparez les cinq tailles avec les inscriptions 22.",
    "Commencez par 8 dents, puis doublez ce nombre.",
    "Placez 8, 16, 24 dents dans la machine 24."
  ],
  "24": [
    "Trois axes doivent recevoir des engrenages.",
    "Les cartes 22 et 23 donnent les dimensions : le troisième totalise les deux premiers.",
    "De gauche à droite : 8, 16, 24 dents."
  ],
  "25": [
    "Les quatre flèches ont des couleurs différentes.",
    "Prenez les règles 15 et la cible 16 ; numérotez les zones depuis le centre.",
    "Machine 16 : blanche 2, bleue 3, verte 4, rouge 5."
  ],
  "26": [
    "Les lignes sans bâton indiquent les passages sans garde.",
    "Du puits aux geôles : Cerf, Loup, Renard.",
    "Sur le plan 18 : 4, 2, 8. Saisissez 428."
  ],
  "27": [
    "Le plateau gauche contient déjà 23 livres.",
    "Il faut deux poids à gauche et trois à droite, pour 36 livres de chaque côté.",
    "Machine 40 : gauche 5 et 8 ; droite 3, 15 et 18."
  ],
  "28": [
    "Petit Jean est prisonnier ; un geôlier surveille les cellules.",
    "Explorez les deux pistes : le prisonnier et le geôlier.",
    "Prenez 11 et 29 ; défaussez 14."
  ],
  "29": [
    "Le geôlier dort ; regardez ce qu’il a laissé sur la table.",
    "Le trousseau vous aidera à ouvrir la cellule.",
    "Prenez 30 puis défaussez 29."
  ],
  "30": [
    "Les clés diffèrent par leur longueur, leurs dents et leur anneau.",
    "Utilisez les trois descriptions de Petit Jean, carte 32.",
    "Les clés recherchées sont 1, 6 et 3 : code 163."
  ],
  "31": [
    "Le marchand vous remet une invitation de Marianne.",
    "Elle doit être présentée à l’entrée du tournoi.",
    "Prenez 12 et 13 ; défaussez 10."
  ],
  "32": [
    "Comparez chaque description aux clés de la carte 30.",
    "Longue à deux dents, courte à deux dents, puis anneau triangulaire.",
    "Les numéros sont 1, 6, 3 : code 163."
  ],
  "33": [
    "Petit Jean est libre, mais le trésor reste à récupérer.",
    "Il faut maintenant passer le garde du trésor.",
    "Récupérez 34 et 35."
  ],
  "34": [
    "Le garde exige une autorisation portant le sceau du shérif.",
    "Résolvez l’ordre des blasons sur la carte 35.",
    "Saisissez 7294 pour obtenir le sceau, carte 36."
  ],
  "35": [
    "La couronne ouvre la marche, le soleil vient en dernier.",
    "Le cerf précède immédiatement la fleur de lys.",
    "Couronne 7, Cerf 2, Fleur de lys 9, Soleil 4 : code 7294."
  ],
  "36": [
    "Le sceau autorise l’accès à la salle du trésor.",
    "Présentez-le au garde conformément au texte.",
    "Prenez 37 ; défaussez 34 et 36."
  ],
  "37": [
    "La salle contient une balance, des poids et un registre.",
    "Ces trois éléments sont nécessaires pour résoudre le mécanisme.",
    "Prenez 27, 38 et 40 ; défaussez 37."
  ],
  "38": [
    "Les cinq poids doivent être répartis entre les deux plateaux.",
    "Le registre 27 fixe deux poids à gauche et trois à droite ; la charge fixe est 23.",
    "Gauche : 5 et 8 ; droite : 3, 15 et 18."
  ],
  "39": [
    "La galerie révèle les éléments d’une porte mécanique.",
    "Récupérez les inscriptions, les engrenages et la porte.",
    "Prenez 22, 23 et 24 ; défaussez 19 et 20."
  ],
  "40": [
    "Lisez le registre 27 et observez les poids 38.",
    "Avec 23 livres déjà à gauche, il faut atteindre 36 de chaque côté.",
    "Gauche : 5 et 8 ; droite : 3, 15 et 18."
  ],
  "41": [
    "Le coffre est ouvert, mais il reste à quitter le château.",
    "Cherchez le passage de secours indiqué sur la carte.",
    "Prenez 42 et défaussez 41."
  ],
  "42": [
    "Comparez les trois passages : un seul est praticable.",
    "Le premier est obstrué, le deuxième fermé par une grille.",
    "Le passage 3 est libre. Prenez 43."
  ],
  "43": [
    "Le premier chiffre est le numéro du passage praticable (42).",
    "Le passage est le 3 ; son double est 6. Additionnez-les.",
    "Saisissez 369."
  ],
  "44": [
    "Robin et Petit Jean sont de retour à Sherwood.",
    "Le trésor doit être rendu aux villageois.",
    "Récupérez la carte 45."
  ],
  "45": [
    "La mission est accomplie.",
    "Petit Jean est libre et le trésor est rendu aux villageois.",
    "Vous avez terminé l’aventure !"
  ]
}};
const STEPS=['combo:3+4','machine:6','combo:12+13','machine:16','combo:19+20','machine:24','code:428','combo:11+21','code:163','code:7294','machine:40','code:369'];
function isMachineCorrect(id,value){const m=SCENARIO.machines.find(m=>m.id===id);if(!m)return false;if(id===40){if(!value||!Array.isArray(value.left)||!Array.isArray(value.right))return false;const l=value.left,r=value.right,all=l.concat(r);return l.length===2&&r.length===3&&all.length===new Set(all).size&&all.every(x=>m.options.includes(x))&&23+l.reduce((a,b)=>a+b,0)===r.reduce((a,b)=>a+b,0)}return Array.isArray(value)&&value.length===m.answer.length&&value.every((x,i)=>x===m.answer[i]);}
