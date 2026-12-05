# ENIGM v2.3.23 PWA

Decompressez l'archive dans un dossier vide en conservant son arborescence. Sous Windows, lancez Lancer-ENIGM.cmd (Node.js 18 ou plus recent). Utilisez toujours la meme adresse et le meme profil pour retrouver vos sauvegardes.
Au premier lancement, attendez Pret hors ligne avant de couper Internet ou d'arreter le serveur. Dans Chrome ou Edge, utilisez Installer (bouton si propose ou menu navigateur). Sur iPhone/iPad utilisez un hebergement HTTPS, Safari, Partager, puis Sur l'ecran d'accueil.
Deploiement facultatif : hebergez l'arborescence sur HTTPS a la racine ou sous un dossier, puis ouvrez son URL avec / a la fin. .nojekyll preserve les fichiers sur GitHub Pages. Rien n'a ete publie. Ne lancez pas la PWA en ouvrant directement index.html (file://).
Les sauvegardes web restent sur cette adresse et dans ce profil navigateur. Elles sont independantes de l'application Android. Ne les effacez pas pour une mise a jour.
Si le port 8765 est deja utilise : depuis PowerShell dans ce dossier, lancez $env:ENIGM_PORT='8767'; node .\serveur-local.cjs --ouvrir. Un autre port utilise un espace de sauvegarde distinct.
Si vous modifiez les fichiers, relancez Actualiser-cache.ps1. Une mise a jour n'efface pas les sauvegardes ; fermez puis rouvrez toutes les fenetres ENIGM lorsque le nouveau cache est pret.

## Contenu
- La 2.3.23 conserve les corrections de la 2.3.22 et ameliore les performances du Nil : visuels d'ambiance optimises, six ressources graphiques incluses hors ligne et visionneuse HD retravaillee.
- Neuf aventures. Le Nil des Ombres conserve les correctifs de la 2.3.21 et ajoute en 2.3.22 une barre d'outils d'observation plus compacte, l'ouverture automatique des cartes valides et des options mieux adaptees au portrait.
- Astréval est le portage web de la PWA precedente. Le clavier reste utilisable ; le scanner necessite une camera et la reconnaissance de texte du navigateur et ne reproduit pas ML Kit Android.
- Le Manoir conserve les animations MP4 presentes dans la base 2.3.20 (dont 729 et 1215). Le cache gere les requetes de lecture partielle.
