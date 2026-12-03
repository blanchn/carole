# 📋 Guide Administrateur — Gestion des Vendeurs (Tenants)

Ce guide décrit la procédure complète pour intégrer un nouveau vendeur dans l'application **Gestion de Marché Public** à l'aide du classeur central **`Registre des tenants`**.

---

## 1. Structure du Google Sheet d'un vendeur

Chaque vendeur possède son propre fichier Google Sheets (créé depuis votre modèle via un lien `.../copy` et partagé avec votre adresse Gmail en mode **Éditeur**). Le classeur contient les onglets suivants *(l'onglet **`Dépenses`** est aussi créé automatiquement par l'application dès la première ouverture s'il n'existe pas encore)* :

1. **`Inventaire`** : `ID` | `Nom` | `Quantité` | `Prix` | `Catégorie`
2. **`Ventes`** : `Date` | `Événement` | `Article` | `Prix` | `Paiement`
3. **`Événements`** : `Nom` | `Date` | `Fond de caisse` *(colonne `C` facultative, remplie par l'app)*
4. **`Dépenses`** *(créé automatiquement)* : `Date` | `Événement` | `Description` | `Montant`
5. **`Catégories`** : `Catégorie`
6. **`Configuration`** :

| Cellule | Colonne A (`Paramètre`) | Colonne B (`Valeur`) | Rôle |
| :--- | :--- | :--- | :--- |
| **Ligne 1** | `Paramètre` | `Valeur` | En-tête |
| **Ligne 2** | `Titre` | `🧶 Les tricots de Nathalie` | **Lue par l'app (`B2`)** : titre affiché dans l'en-tête, l'onglet et le PDF *(l'emoji au début est automatiquement masqué dans l'en-tête si une icône Canva `&icon=` est fournie)* |
| **Ligne 3** | `Taxes incluses` | `NON` *(ou `OUI`)* | **Lue/Modifiée par l'app (`B3`)** : active la ventilation TPS/TVQ dans l'export CSV |
| **Ligne 4** | `Clé d'accès (PIN)` | `nathalie_9f8a7b6c5d4e3f2a1b0c` | *Mémo privé* |
| **Ligne 5** | `Lien complet` | `https://...` | **URL de secours (`B5`)** : utilisée par le générateur de Code QR si l'application est ouverte directement depuis Google Apps Script |

---

## 2. Procédure d'ajout d'un nouveau vendeur (5 minutes)

### Étape 1 : Récupérer le Google Sheet du vendeur

1. Envoyez le message d'accueil (section 4 ci-dessous) avec le lien modèle se terminant par **`/copy`**.
2. Vérifiez que le vendeur a bien partagé sa copie avec votre compte Gmail en mode **Éditeur**.
3. Copiez l'**ID unique** à 44 caractères situé dans l'URL de sa feuille (entre `/d/` et `/edit`).

### Étape 2 : Activer le vendeur dans `Registre des tenants`

1. Ouvrez votre classeur privé **`Registre des tenants`** dans votre Google Drive (onglet **`Tenants`**).
2. Inventez une clé secrète unique et difficile à deviner (20+ caractères aléatoires), par exemple :
   `sophie_8a4b2c9d1e7f3a6b5c0d`
3. Ajoutez une nouvelle ligne dans le tableau :

| A (`PIN`) | B (`Sheet_ID`) | C (`Vendeur / Note`) | D (`Actif`) |
| :--- | :--- | :--- | :--- |
| `sophie_8a4b2c9d1e7f3a6b5c0d` | `ID_SHEET_SOPHIE` | Sophie Bougies | `OUI` |

*(Pour suspendre temporairement l'accès d'un vendeur à tout moment, passez simplement sa colonne `D` à **`NON`**).*

### Étape 3 : Créer le sous-dossier d'icônes sur GitHub (`docs/`)

1. Dans **Canva**, créez un visuel carré de **`512 × 512 px`** (fond plein, sans transparence) et exportez deux fichiers PNG :
   * **`icon-512.png`** (`512 × 512 px`) — utilisée pour l'icône d'application et affichée automatiquement dans l'en-tête de l'app
   * **`icon-192.png`** (`192 × 192 px`)
2. Dans VS Code, dupliquez un dossier existant (ex: `docs/nathalie/`) et renommez-le avec l'identifiant court du vendeur (ex: `docs/sophie/`). Assurez-vous qu'il contient bien les 5 fichiers : `index.html`, `manifest.json`, `sw.js`, `icon-192.png` et `icon-512.png`.
3. Remplacez `icon-192.png` et `icon-512.png` dans `docs/sophie/` par les deux images Canva.
4. Mettez à jour le nom de l'atelier dans :
   * `docs/sophie/manifest.json` (`"name"` et `"short_name"`)
   * `docs/sophie/index.html` (`<title>` et `apple-mobile-web-app-title` — vérifiez que le script transmet bien `pin`, `parentUrl` et `icon`)
5. Publiez sur GitHub :

   ```bash
   git add docs/sophie
   git commit -m "Ajout tenant sophie"
   git push
   ```

### Étape 4 : Tester et remettre le Code QR au vendeur

1. Ouvrez l'URL complète du vendeur dans votre navigateur :
   `https://VOTRE_NOM.github.io/VOTRE_DEPOT/sophie/?pin=sophie_8a4b2c9d1e7f3a6b5c0d`
2. Vérifiez que son icône Canva, son titre, ses catégories et son inventaire s'affichent correctement.
3. Cliquez sur l'**icône d'aide** en haut à droite de l'application : la fenêtre génère automatiquement son **code QR personnalisé** et son lien direct prêt à installer sur cellulaire.

---

## 3. Rappel : Configuration serveur (`MASTER_SHEET_ID`)

Dans **Google Apps Script > Paramètres du projet (⚙️) > Propriétés du script**, une seule propriété est requise :

* **`MASTER_SHEET_ID`** : L'ID à 44 caractères de votre classeur **`Registre des tenants`**.

*(Aucun redéploiement `./deploy.sh` n'est nécessaire lorsque vous ajoutez, modifiez ou suspendez un vendeur dans **`Registre des tenants`**).*

---

## 4. Modèle de message à envoyer à un nouveau vendeur

> Bonjour [Prénom],
>
> Voici comment préparer ton fichier de données pour l’application de gestion de marché (ça prend moins de 2 minutes) :
>
> **1. Créer ton fichier dans ton Google Drive :**
> Clique sur ce lien puis appuie sur le bouton bleu **« Créer une copie »** :
> 👉 [COLLE_ICI_TON_LIEN_MODÈLE_AVEC_/copy]
>
> **2. Personnaliser ton atelier :**
> Dans le fichier qui vient de s’ouvrir, clique sur l’onglet **Configuration** tout en bas :
>
> * En **B2**, remplace *« Mon Atelier »* par le nom de ton entreprise (ex : *🕯️ Les Bougies de Sophie*).
> * En **B3**, indique **OUI** si tes prix incluent les taxes (TPS/TVQ) ou **NON** sinon (tu pourras aussi changer ce réglage directement dans l’application).
>
> **3. Connecter ton fichier à l’application :**
>
> * Clique sur le bouton bleu **Partager** en haut à droite de ton fichier.
> * Ajoute mon adresse courriel (**[TON_ADRESSE@gmail.com]**) avec le rôle **Éditeur**, puis clique sur **Envoyer**.
> * Copie l’adresse web de ton fichier (en haut dans ton navigateur) et envoie-la-moi en réponse à ce message !
>
> Dès que je la reçois, j’active ton accès et je t’envoie ton lien personnel et ton code QR pour l’installer sur ton téléphone. 😊
