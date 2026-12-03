# ENIGM V21.9 PWA

## Démarrer et installer sous Windows

1. Décompressez l’archive en conservant ses dossiers.
2. Si nécessaire, installez Node.js (version 18 ou supérieure). Le lanceur local utilise uniquement les modules inclus dans Node.js.
3. Double-cliquez sur `Lancer-ENIGM.cmd`. Le jeu s’ouvre à l’adresse `http://127.0.0.1:8765/` (par défaut). Gardez la fenêtre du serveur ouverte jusqu’à l’affichage de **Prêt hors ligne** dans le lanceur. Le premier chargement met en cache environ 83 Mo.
4. Cliquez sur **Installer** si le bouton apparaît, ou utilisez la commande d’installation de Chrome ou Edge. Sur iPhone et iPad, ouvrez la version HTTPS dans Safari et utilisez **Partager → Sur l’écran d’accueil**.
5. Pour vérifier le mode hors ligne, fermez le serveur local après la préparation du cache et rouvrez l’application installée. Utilisez toujours la même adresse et le même profil navigateur.

Si le port est déjà utilisé, lancez depuis PowerShell `$env:ENIGM_PORT='8767'; node .\serveur-local.cjs --ouvrir`. Changer de port crée un espace de sauvegarde distinct.

## Déployer sur un hébergement HTTPS

- Placez les fichiers web à la racine du site ou dans un dossier comme `/jeux/enigm/`. Ouvrez l’adresse avec la barre oblique finale. L’hébergement doit servir `index.html` à cette adresse et conserver tous les chemins et noms de fichiers du projet. Les scripts `.cmd`, `.cjs`, `.ps1` et le guide peuvent rester sur votre PC.
- Servez le manifeste comme `application/manifest+json`, les fichiers JavaScript comme JavaScript, les MP4 comme `video/mp4` et les pistes audio avec leur type MIME. Activez les requêtes partielles sur l’hébergement pour faciliter la lecture lors du premier chargement. Le service worker répond lui-même aux plages de bytes simples à partir des fichiers mis en cache.
- Publiez les fichiers d’une même livraison ensemble. Configurez la revalidation HTTP pour `sw.js`, `precache.js` et `manifest.webmanifest`. Après toute modification des fichiers web, exécutez `Actualiser-cache.ps1` pour recalculer la liste et la version du cache.
- Une mise à jour complète attend la fermeture des fenêtres ENIGM déjà ouvertes. La version active reste utilisable pendant le téléchargement. Rouvrez l’application après fermeture de toutes ses fenêtres. Le jeu reste utilisable avec la version précédente si le téléchargement de la nouvelle version échoue.

## Sauvegardes et audio

La progression et les réglages sont conservés dans le stockage local du profil et de l’adresse utilisés. Ils n’exigent aucun compte. Effacer les données du site les efface aussi et retire le cache. Une installation Android existante conserve ses propres sauvegardes. Les navigateurs peuvent demander une interaction avant le démarrage du son. Sur le lanceur, utilisez **Musique** pour jouer la piste d’introduction Android.

## Provenance et adaptations

- Base Android V21.9 issue de `ENIGM_v21.9_release.aab`. Les sources Java locales V21.9 servent au portage natif. Le lanceur et les sept jeux déjà écrits pour le Web reprennent les ressources de la version Android.
- Astréval reprend les 15 validations, leurs défausses et révélations, les indices, le chronomètre d’une heure, les visuels de fond, les boutons et les sons Android. L’interface native et ses effets sont adaptés en HTML et CSS. La saisie au clavier intégré est disponible. L’option **Scanner** dépend de la reconnaissance de texte du navigateur et de l’accès à la caméra. Le moteur Android ML Kit n’est pas reproduit.
- Le Manoir conserve le mécanisme de révélation V21.9. Les vidéos de succès 1125, 3816, 523 et 2541 proviennent du paquet. **Le portage ajoute 531**, avec `531_Autel_HD_bruite.mp4` et la carte 32 à la fin de l’animation. Les codes 729, 1423 et 1215 conservent leur comportement de jeu d’origine, sans ajout de vidéo.
## Vérifications effectuées

Essais automatisés dans Chrome 158.0.8127.37 en mode sans fenêtre sur Windows, à l’adresse de test locale `/pwa/enigm/`.

- Manifeste lu sans erreur par Chrome, contrôle d’installabilité sans erreur et dimensions des trois icônes vérifiées. Grille à trois colonnes en portrait (390 × 844) et paysage (844 × 390).
- Service worker activé et 396 fichiers mis en cache. Après simulation de la coupure réseau, lancement depuis la grille et passage en partie pour les huit jeux. Les huit parties ont écrit une sauvegarde locale.
- Manoir : cinq codes saisis au clavier intégré, ouverture et fermeture de chaque animation puis vérification des cartes révélées, dont la carte 32 pour le code 531. Chaque MP4 est décodable hors ligne et renvoie HTTP 206 avec les 64 octets demandés.
- Astréval : première révélation par le clavier, sauvegarde relue après navigation, parcours jusqu’à la carte 50 et à l’écran de victoire après les 15 validations.
- Mise à jour : les deux générations de cache coexistent pendant l’attente. Après fermeture de la page contrôlée, la nouvelle version devient active et l’ancien cache est retiré.
- Provenance : le manifeste Android indique 21.9 et les empreintes des 368 ressources de jeu du paquet AAB concordent avec celles de l’APK V21.9. Le fichier 531 embarqué est identique à la vidéo locale validée.

Les six autres jeux ont été testés jusqu’à l’entrée en partie. L’installation via le menu graphique, Safari, les appareils mobiles réels, la caméra d’Astréval et l’écoute des pistes sur haut-parleurs n’ont pas été testés. Aucun déploiement public n’a été réalisé.
