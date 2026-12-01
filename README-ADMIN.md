# 📋 Procédure Administrateur : Ajouter un nouveau vendeur (Tenant)

Ce guide explique comment configurer et activer un nouveau vendeur dans l'application en utilisant le **Registre des tenants** et le modèle Google Sheets partagé.

---

## Étape 1 : Envoyer le modèle au vendeur et récupérer son Google Sheet

1. Envoyez le message d'accueil ci-dessous au vendeur avec le lien **`.../copy`** de votre feuille modèle vierge (*Modèle - Gestion de Marché*).
2. Vérifiez que le vendeur a bien partagé sa copie avec votre adresse Gmail (celle qui héberge le projet Apps Script) en mode **Éditeur**.
3. Ouvrez son Google Sheet et copiez son **ID unique** (les 44 caractères situés entre `/d/` et `/edit` dans l'URL).

### Structure de l'onglet `Configuration` dans la feuille du vendeur :

| Cellule | Colonne A (`Paramètre`) | Colonne B (`Valeur`) | Rôle dans l'application |
| :--- | :--- | :--- | :--- |
| **Ligne 1** | `Paramètre` | `Valeur` | En-tête |
| **Ligne 2** | `Titre` | `🕯️ Les Bougies de Sophie` | **Lue par l'app (`B2`)** : titre affiché dans l'en-tête, l'onglet et la fiche PDF |
| **Ligne 3** | `Taxes incluses` | `NON` *(ou `OUI`)* | **Lue par l'app (`B3`)** : active la ventilation TPS/TVQ dans l'export CSV (modifiable aussi via le switch dans l'app) |
| **Ligne 4** | `Clé d'accès (PIN)` | `sophie_8a4b2c9d1e7f3a6b5c0d` | *Ignorée par le code* (mémo privé pour vous) |
| **Ligne 5** | `Lien complet` | `https://VOTRE_NOM.github.io/.../sophie/?pin=...` | *Ignorée par le code* (mémo privé pour vous) |

---

## Étape 2 : Créer le dossier d'icônes sur GitHub (`docs/`)

*(Permet d'offrir une icône d'écran d'accueil Canva unique sur iPhone et Android).*

1. **Dans Canva :** Créez un design carré de **`512 × 512 px`** (avec un arrière-plan plein, sans transparence) et exportez deux images PNG :
   * **`icon-512.png`** (`512 × 512 px`)
   * **`icon-192.png`** (`192 × 192 px`)
2. **Dans VS Code :** Dupliquez le dossier `docs/carole/` et renommez la copie avec l'identifiant court du vendeur (ex: `docs/sophie/`).
3. Remplacez `icon-192.png` et `icon-512.png` dans `docs/sophie/` par les deux images Canva.
4. Mettez à jour le nom de l'atelier dans :
   * `docs/sophie/manifest.json` (`"name"` et `"short_name"`)
   * `docs/sophie/index.html` (`<title>` et `apple-mobile-web-app-title`)
5. **Publiez sur GitHub Pages :**
   ```bash
   git add docs/sophie
   git commit -m "Ajout tenant sophie"
   git push
   ```

---

## Étape 3 : Enregistrer le vendeur dans le `Registre des tenants`

1. Inventez une **clé secrète aléatoire** d'au moins 20 caractères (ex: `sophie_8a4b2c9d1e7f3a6b5c0d`).
2. Ouvrez votre classeur privé **`Registre des tenants`** dans Google Drive (onglet `Tenants`).
3. Ajoutez une nouvelle ligne à la suite du tableau :

| A (`PIN`) | B (`Sheet_ID`) | C (`Vendeur / Note`) | D (`Actif`) |
| :--- | :--- | :--- | :--- |
| `sophie_8a4b2c9d1e7f3a6b5c0d` | `ID_DU_GOOGLE_SHEET_DE_SOPHIE` | Sophie Bougies | `OUI` |

*(Pour suspendre temporairement l'accès d'un vendeur sans supprimer ses données, passez simplement la colonne `D` à `NON`).*

---

## Étape 4 : Tester et remettre le Code QR au vendeur

1. Ouvrez l'URL complète du vendeur dans votre navigateur :
   `https://VOTRE_NOM.github.io/gestion-marches/sophie/?pin=sophie_8a4b2c9d1e7f3a6b5c0d`
2. Vérifiez que le bon titre (`B2`) et les données s'affichent correctement.
3. Cliquez sur l'icône d'aide (**`?`**) en haut à droite de l'application :
   * La page génère automatiquement son **code QR personnalisé** et son **lien direct**.
   * Envoyez-lui le lien ou imprimez/enregistrez la fiche PDF avec son code QR pour qu'il l'installe sur son téléphone.

---

## ✉️ Modèle de message d'accueil à envoyer au nouveau vendeur

> Bonjour [Prénom],
>
> Voici comment préparer ton fichier de données pour l’application de gestion de marché (ça prend moins de 2 minutes) :
>
> **1. Créer ton fichier dans ton Google Drive :**
> Clique sur ce lien puis appuie sur le bouton bleu **« Créer une copie »** :
> 👉 [COLLE_ICI_TON_LIEN_MODELE_AVEC_/copy]
>
> **2. Personnaliser ton atelier :**
> Dans le fichier qui vient de s’ouvrir, clique sur l’onglet **Configuration** tout en bas :
> * Dans la case **B2**, remplace *« Mon Atelier »* par le nom de ton entreprise (tu peux mettre un emoji devant, ex : *🕯️ Les Bougies de Sophie*).
> * Dans la case **B3**, indique **OUI** si tes prix incluent les taxes (TPS/TVQ) ou **NON** sinon.
>
> **3. Connecter ton fichier à l’application :**
> * Clique sur le bouton bleu **Partager** en haut à droite de ton fichier.
> * Ajoute mon adresse courriel (**[TON_ADRESSE@gmail.com]**), assure-toi que le rôle sélectionné est bien **Éditeur**, puis clique sur **Envoyer**.
> * Copie l’adresse web de ton fichier (dans la barre d'adresse de ton navigateur) et envoie-la-moi en réponse à ce message !
>
> Dès que je la reçois, j’active ton accès et je t’envoie ton lien personnel et ton code QR pour l’installer sur ton téléphone. 😊
