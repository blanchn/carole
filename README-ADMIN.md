# 📋 Procédure Administrateur : Ajouter un nouveau vendeur (Tenant)

Ce guide explique comment configurer et activer un nouveau vendeur en moins de 5 minutes, sans toucher au code source ni aux paramètres Google Apps Script.

---

## Étape 1 : Réception du Google Sheet du vendeur

1. Envoyez le modèle de message ci-dessous au vendeur avec le lien de votre modèle vierge se terminant par **`/copy`**.
2. Vérifiez que le vendeur a bien partagé sa copie avec votre adresse Gmail en mode **Éditeur**.
3. Ouvrez son fichier Google Sheets et copiez son **ID unique** (les 44 caractères situés entre `/d/` et `/edit` dans la barre d'adresse).
4. *(Optionnel)* Notez dans l'onglet **`Configuration`** de sa feuille (en `B3` et `B4`) sa clé d'accès et son lien complet pour référence.

---

## Étape 2 : Créer le dossier d'icônes sur GitHub (`docs/`)

*(À faire uniquement si le vendeur souhaite sa propre icône d'écran d'accueil sur cellulaire).*

1. Dans **Canva**, créez un visuel carré de **`512 × 512 px`** (fond plein, sans transparence) et exportez deux fichiers PNG :
   * **`icon-512.png`** (`512 × 512 px`)
   * **`icon-192.png`** (`192 × 192 px`)
2. Dans VS Code, dupliquez le dossier `docs/carole/` et renommez-le avec l'identifiant court du vendeur (ex. `docs/sophie/`).
3. Remplacez `icon-192.png` et `icon-512.png` dans `docs/sophie/` par les deux images Canva.
4. Mettez à jour le nom de l'atelier dans :
   * `docs/sophie/manifest.json` (`"name"` et `"short_name"`)
   * `docs/sophie/index.html` (`<title>` et `apple-mobile-web-app-title`)
5. Publiez sur GitHub :
   ```bash
   git add docs/sophie
   git commit -m "Ajout tenant sophie"
   git push
   ```

---

## Étape 3 : Enregistrer le vendeur dans le « Registre des tenants »

1. Inventez une clé secrète longue et impossible à deviner (20+ caractères aléatoires), par exemple :
   `sophie_8a4b2c9d1e7f3a6b5c0d`
2. Ouvrez votre fichier Google Sheets privé **`Registre des tenants`** (onglet `Tenants`) et ajoutez une ligne :

| PIN (Colonne A) | Sheet_ID (Colonne B) | Vendeur / Note (Colonne C) | Actif (Colonne D) |
| :--- | :--- | :--- | :--- |
| `sophie_8a4b2c9d1e7f3a6b5c0d` | `ID_DU_SHEET_DE_SOPHIE` | Sophie Bougies | `OUI` |

*(Pour suspendre ou réactiver l'accès d'un vendeur à tout moment, changez simplement la colonne **Actif** entre `OUI` et `NON`).*

---

## Étape 4 : Tester et envoyer le Code QR au vendeur

1. Ouvrez l'adresse complète du nouveau vendeur dans votre navigateur :
   `https://VOTRE_NOM.github.io/VOTRE_DEPOT/sophie/?pin=sophie_8a4b2c9d1e7f3a6b5c0d`
2. Vérifiez que le bon titre (cellule `B2` de son onglet `Configuration`) et ses articles s'affichent bien.
3. Cliquez sur le bouton **`❓`** en haut à droite de l'application :
   * La page d'aide génère automatiquement son **code QR personnalisé** et son **lien direct copiable**.
   * Envoyez-lui le lien direct ou imprimez/enregistrez la fiche PDF avec son code QR pour qu'il l'installe sur son téléphone.

---

## ✉️ Modèle de message à envoyer au nouveau vendeur

> Bonjour [Prénom],
>
> Voici comment préparer ton fichier de données pour l’application de gestion de marché (ça prend moins de 2 minutes) :
>
> **1. Créer ton fichier dans ton Google Drive :**  
> Clique sur ce lien puis appuie sur le bouton bleu **« Créer une copie »** :  
> 👉 [COLLE_ICI_TON_LIEN_AVEC_/copy]
>
> **2. Personnaliser le nom de ton atelier :**  
> Dans le fichier qui vient de s’ouvrir, clique sur l’onglet **Configuration** tout en bas et remplace *« Mon Atelier »* (dans la case **B2**) par le nom de ton entreprise (tu peux même mettre un emoji devant, ex : *🕯️ Les Bougies de Sophie*).
>
> **3. Connecter ton fichier à l’application :**  
> * Clique sur le bouton bleu **Partager** en haut à droite de ton fichier.  
> * Ajoute mon adresse courriel (**[TON_ADRESSE@gmail.com]**) et assure-toi que le rôle sélectionné est bien **Éditeur**, puis clique sur **Envoyer**.  
> * Copie l’adresse web de ton fichier (en haut dans ton navigateur) et envoie-la-moi en réponse à ce message !
>
> Dès que je la reçois, j’active ton accès et je t’envoie ton lien personnel et ton code QR pour l’installer sur ton téléphone. 😊
