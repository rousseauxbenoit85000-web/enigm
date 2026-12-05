"use strict";
const NIL_CARDS = {
  "10": {
    "name": "Le mur des Scribes",
    "type": "Machine"
  },
  "11": {
    "name": "La clé de bronze",
    "type": "Combinaison"
  },
  "12": {
    "name": "Le contenu de la malle",
    "type": "Observation",
    "image": "cards/12.webp"
  },
  "13": {
    "name": "La reconstitution du meurtre",
    "type": "Observation",
    "image": "cards/13.webp"
  },
  "14": {
    "name": "La loupe archéologique",
    "type": "Combinaison"
  },
  "15": {
    "name": "L'inscription révélée",
    "type": "Observation",
    "image": "cards/15.webp"
  },
  "16": {
    "name": "Les miroirs de Râ",
    "type": "Machine"
  },
  "17": {
    "name": "Le carnet du professeur",
    "type": "Observation",
    "image": "cards/17.webp"
  },
  "18": {
    "name": "Le plan reconstitué",
    "type": "Observation",
    "image": "cards/18.webp"
  },
  "19": {
    "name": "Le fragment de papyrus",
    "type": "Combinaison"
  },
  "20": {
    "name": "La malle verrouillée",
    "type": "Combinaison"
  },
  "21": {
    "name": "Le journal de bord",
    "type": "Observation",
    "image": "cards/21.webp"
  },
  "22": {
    "name": "La stèle astronomique",
    "type": "Observation",
    "image": "cards/22.webp"
  },
  "23": {
    "name": "L'inventaire des poids sacrés",
    "type": "Observation",
    "image": "cards/23.webp"
  },
  "24": {
    "name": "Le secret du Nil",
    "type": "Épilogue"
  },
  "25": {
    "name": "La carte de l'expédition",
    "type": "Combinaison"
  },
  "26": {
    "name": "La chambre des offrandes",
    "type": "Observation",
    "image": "cards/26.webp"
  },
  "27": {
    "name": "Le Sceau d'Éternité",
    "type": "Machine"
  },
  "28": {
    "name": "Le jugement des morts",
    "type": "Observation",
    "image": "cards/28.webp"
  },
  "29": {
    "name": "Le fragment de la seconde pyramide",
    "type": "Combinaison"
  },
  "30": {
    "name": "L'intérieur de la cabine",
    "type": "Observation",
    "image": "cards/30.webp"
  },
  "31": {
    "name": "La porte de la cabine du professeur",
    "type": "Combinaison"
  },
  "32": {
    "name": "Le navigateur du Nil",
    "type": "Machine"
  },
  "33": {
    "name": "Le débarquement nocturne",
    "type": "Observation",
    "image": "cards/33.webp"
  },
  "34": {
    "name": "L'amulette du scarabée",
    "type": "Combinaison"
  },
  "35": {
    "name": "La porte des quatre dieux",
    "type": "Machine"
  },
  "36": {
    "name": "Les constellations oubliées",
    "type": "Observation",
    "image": "cards/36.webp"
  },
  "37": {
    "name": "Les dépositions des suspects",
    "type": "Observation",
    "image": "cards/37.webp"
  },
  "38": {
    "name": "Le papyrus des Scribes",
    "type": "Observation",
    "image": "cards/38.webp"
  },
  "39": {
    "name": "La statue du gardien",
    "type": "Observation",
    "image": "cards/39.webp"
  },
  "40": {
    "name": "Les antiquités contrefaites",
    "type": "Observation",
    "image": "cards/40.webp"
  },
  "41": {
    "name": "Le papyrus du chemin interdit",
    "type": "Observation",
    "image": "cards/41.webp"
  },
  "42": {
    "name": "La balance de Maât",
    "type": "Machine"
  },
  "43": {
    "name": "Les sept interdictions",
    "type": "Observation",
    "image": "cards/43.webp"
  },
  "44": {
    "name": "Le plan des chambres secrètes",
    "type": "Observation",
    "image": "cards/44.webp"
  },
  "45": {
    "name": "La tablette microscopique",
    "type": "Combinaison"
  },
  "46": {
    "name": "Le calendrier céleste",
    "type": "Machine"
  },
  "47": {
    "name": "Le coffre du professeur",
    "type": "Code"
  },
  "48": {
    "name": "La boussole de l'expédition",
    "type": "Observation",
    "image": "cards/48.webp"
  },
  "49": {
    "name": "La clé de la cabine",
    "type": "Combinaison"
  },
  "50": {
    "name": "Le disque solaire",
    "type": "Observation",
    "image": "cards/50.webp"
  },
  "51": {
    "name": "La scène du crime",
    "type": "Combinaison"
  },
  "52": {
    "name": "Le passage sous le désert",
    "type": "Observation",
    "image": "cards/52.webp"
  },
  "53": {
    "name": "Le secret des quatre dieux",
    "type": "Observation",
    "image": "cards/53.webp"
  },
  "54": {
    "name": "L'entrée de la pyramide",
    "type": "Combinaison"
  },
  "55": {
    "name": "L'accusation finale",
    "type": "Code"
  },
  "01": {
    "name": "Bienvenue à bord de l'Anubis",
    "type": "Départ"
  },
  "02": {
    "name": "Le registre clandestin",
    "type": "Combinaison"
  },
  "03": {
    "name": "Le télégramme chiffré",
    "type": "Code"
  },
  "04": {
    "name": "Le labyrinthe d'Anubis",
    "type": "Machine"
  },
  "05": {
    "name": "Le vestibule des Scribes",
    "type": "Observation",
    "image": "cards/05.webp"
  },
  "06": {
    "name": "L'alphabet des hiéroglyphes",
    "type": "Observation",
    "image": "cards/06.webp"
  },
  "07": {
    "name": "La preuve irréfutable",
    "type": "Observation",
    "image": "cards/07.webp"
  },
  "08": {
    "name": "La salle des divinités",
    "type": "Observation",
    "image": "cards/08.webp"
  },
  "09": {
    "name": "Les marchandises suspectes",
    "type": "Observation",
    "image": "cards/09.webp"
  }
};
const NIL_STORY = ["Égypte, novembre 1932.","Vous embarquez à Louxor à bord de l’Anubis, un élégant bateau à vapeur qui remonte le Nil avec un groupe restreint de voyageurs. Parmi eux se trouve le professeur Delcourt, éminent égyptologue, venu finaliser une découverte majeure.","Au cours de la nuit, le professeur est retrouvé sans vie dans sa cabine. Un meurtre a été commis à bord.","À vous de mener l’enquête, de rassembler les preuves et de découvrir la vérité, jusqu’au cœur des pyramides."];
