# 📋 Procédure Administrateur : Ajouter un nouveau vendeur (Tenant)

Ce guide explique comment intégrer un nouveau vendeur dans l'application multi-locataire en utilisant le **Registre Maître** (sans jamais exposer le code source ni les clés d'accès dans GitHub).

---

## Étape 1 : Réception du Google Sheet du vendeur
1. Envoyez le message d'accueil ci-dessous au vendeur avec le lien vers le modèle **`.../copy`**.
2. Vérifiez que le vendeur a bien partagé sa copie avec votre adresse Gmail en mode **Éditeur**.
3. Ouvrez son lien Google Sheets et copiez son **ID unique** (les 44 caractères entre `/d/` et `/edit` dans l'URL).
4. *(Optionnel)* Notez la clé secrète et le lien complet en lignes 3 et 4 de l'onglet **`Configuration`** de sa feuille pour référence personnelle.

---

## Étape 2 : Créer le dossier d'icônes sur GitHub (`docs/`)
*(À faire uniquement si le vendeur souhaite sa propre icône d'écran d'accueil Canva).*

1. Dans **Canva**, créez un visuel carré de **`512 × 512 px`** (fond plein, sans transparence) et exportez deux fichiers PNG :
   * **`icon-512.png`** (`512 × 512 px`)
   * **`icon-192.png`** (`192 × 192 px`)
2. Dans VS Code, dupliquez le dossier `docs/carole/` et renommez-le avec l'identifiant court du vendeur (ex: `docs/sophie/`).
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

## Étape 3 : Activer l'accès dans le Google Sheet « Registre Maître »
1. Inventez une clé secrète longue et impossible à deviner (20+ caractères aléatoires), par exemple :
   `sophie_8a4b2c9d1e7f3a6b5c0d`
2. Ouvrez votre fichier privé **`🔐 Registre Maître - Gestion Marchés`** dans votre Google Drive (onglet **`Tenants`**).
3. Ajoutez une nouvelle ligne à la suite du tableau :

| A (`PIN`) | B (`Sheet_ID`) | C (`Vendeur / Note`) | D (`Actif`) |
| :--- | :--- | :--- | :--- |
| `sophie_8a4b2c9d1e7f3a6b5c0d` | `ID_SHEET_SOPHIE` | Sophie Bougies | `OUI` |

*(Pour suspendre temporairement l'accès d'un vendeur, il suffit de changer `OUI` en `NON` dans la colonne **D**).*

---

## Étape 4 : Tester et envoyer le Code QR au vendeur
1. Ouvrez l'adresse complète du nouveau vendeur dans votre navigateur :
   `https://VOTRE_NOM.github.io/gestion-marches/sophie/?pin=sophie_8a4b2c9d1e7f3a6b5c0d`
2. Vérifiez que le bon titre (cellule `B2` de son onglet `Configuration`) et ses articles s'affichent correctement.
3. Cliquez sur le bouton **`❓`** en haut à droite de l'application :
   * La page d'aide génère automatiquement son **code QR personnalisé** et son **lien direct**.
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
