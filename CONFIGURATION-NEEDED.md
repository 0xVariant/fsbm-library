# Configuration des liens Drive

La nouvelle page d'accueil est prête côté interface. Avant publication, renseigner :

1. `driveUrl` dans `src/data/catalogue/informatique-appliquee/catalogue.json` : lien du dossier Google Drive racine de toute la filière Informatique Appliquée (pas le dossier Algorithmique).
2. `administrativeDriveUrl` dans `src/data/site-config.json` : lien du dossier Google Drive des documents administratifs.

Pour chaque nouvelle filière (Physique-Chimie, Biologie, etc.), créer son catalogue JSON et définir son `driveUrl` vers le dossier racine de cette filière.

Les liens doivent être des URL HTTPS de dossiers Google Drive (`https://drive.google.com/drive/folders/...`).
