# 📋 Guide Administrateur — Gestion des Commerçants (Tenants)

Ce guide détaille la procédure complète pour ajouter, configurer ou suspendre un commerçant dans l'application, ainsi que la structure des fichiers Google Sheets.

---

## 🗂️ Architecture des données

1. **Google Sheet Central (`Registre des tenants`) :**
   * Situé dans votre Google Drive privé.
   * Son ID (44 caractères) est enregistré dans **Google Apps Script > Paramètres du projet (⚙️) > Propriétés du script** sous la clé **`MASTER_SHEET_ID`**.
   * Contient l'onglet **`Tenants`** avec les colonnes :
     * **Colonne A (`PIN`) :** Clé secrète aléatoire (24+ caractères).
     * **Colonne B (`Sheet_ID`) :** ID à 44 caractères du Google Sheet du commerçant.
     * **Colonne C (`Vendeur / Note`) :** Nom du commerçant (mémo privé).
     * **Colonne D (`Actif`) :** `OUI` (accès autorisé) ou `NON` (accès suspendu).

2. **Google Sheet de chaque commerçant :**
   * Créé par le commerçant dans son propre Google Drive via votre lien modèle **`.../copy`** et partagé avec votre adresse Gmail en mode **Éditeur**.
   * Contient les 5 onglets : `Inventaire`, `Ventes`, `Événements`, `Catégories` et `Configuration`.

### Structure de l'onglet `Configuration` (chez chaque commerçant)

| Cellule | Colonne A (`Paramètre`) | Colonne B (`Valeur`) | Rôle dans l'application |
| :--- | :--- | :--- | :--- |
| **Ligne 1** | `Paramètre` | `Valeur` | En-tête |
| **Ligne 2** | `Titre` | `🧵 Création Couture de Carole` | **Lue par l'app (`B2`)** : titre affiché dans l'en-tête, l'onglet et le PDF |
| **Ligne 3** | `Taxes incluses` | `NON` *(ou `OUI`)* | **Lue par l'app (`B3`)** : active la ventilation TPS/TVQ dans l'export CSV *(modifiable aussi depuis l'app)* |
| **Ligne 4** | `Clé d'accès (PIN)` | `carole_9f8a7b6c5d4e3f2a1b0c` | *Ignorée par le code* (mémo privé) |
| **Ligne 5** | `Lien complet` | `https://...github.io/.../carole/?pin=...` | *Ignorée par le code* (mémo privé) |

---

## ➕ Procédure : Ajouter un nouveau commerçant (en 4 étapes)

### Étape 1 : Réception du Google Sheet du vendeur
1. Envoyez le message d'accueil (modèle ci-dessous) avec votre lien Google Sheet modèle terminé par **`/copy`**.
2. Vérifiez que le vendeur a bien partagé sa copie avec votre adresse Gmail en mode **Éditeur**.
3. Ouvrez son lien Google Sheets et copiez son **ID unique** (les 44 caractères entre `/d/` et `/edit` dans l'URL).

---

### Étape 2 : Créer le dossier d'icônes PWA sur GitHub (`docs/`)
*(À faire si le vendeur souhaite sa propre icône d'écran d'accueil sur cellulaire).*

1. Dans **Canva**, créez un visuel carré de **`512 × 512 px`** (avec un arrière-plan plein, sans transparence) et exportez deux fichiers PNG :
   * **`icon-512.png`** (`512 × 512 px`)
   * **`icon-192.png`** (`192 × 192 px`)
2. Dans VS Code, dupliquez le dossier `docs/carole/` et renommez-le avec l'identifiant court du vendeur (ex : `docs/sophie/`).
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

### Étape 3 : Enregistrer le vendeur dans `Registre des tenants`
1. Inventez une clé secrète longue et aléatoire (24+ caractères), par exemple :
   `sophie_8a4b2c9d1e7f3a6b5c0d`
2. Ouvrez votre Google Sheet **`Registre des tenants`** et ajoutez une nouvelle ligne dans l'onglet **`Tenants`** :
   * **Colonne A (`PIN`) :** `sophie_8a4b2c9d1e7f3a6b5c0d`
   * **Colonne B (`Sheet_ID`) :** *(l'ID à 44 caractères copié à l'étape 1)*
   * **Colonne C (`Vendeur`) :** `Sophie Bougies`
   * **Colonne D (`Actif`) :** `OUI`
3. *(Optionnel)* Notez la clé secrète et le lien complet en `B4` et `B5` de l'onglet `Configuration` du vendeur pour vos archives.

---

### Étape 4 : Tester et envoyer le Code QR au vendeur
1. Ouvrez l'adresse complète du nouveau vendeur dans votre navigateur :
   `https://VOTRE_NOM.github.io/gestion-marches/sophie/?pin=sophie_8a4b2c9d1e7f3a6b5c0d`
2. Vérifiez que le bon titre (`B2`) et ses articles s'affichent.
3. Cliquez sur l'icône d'aide (**`?`**) en haut à droite de l'application :
   * La page génère automatiquement son **code QR personnalisé** et son **lien direct copiable**.
   * Envoyez-lui le lien direct ou imprimez/enregistrez la fiche PDF avec son code QR.

---

## ⏸️ Suspendre ou réactiver un accès

* Ouvrez votre Google Sheet **`Registre des tenants`**.
* Changez simplement la colonne **D (`Actif`)** du vendeur concerné de `OUI` à **`NON`**.
* L'accès est bloqué immédiatement (`Accès suspendu pour ce compte`) sans avoir à modifier le code ni redéployer l'application.

---

## ✉️ Modèle de message d'accueil pour un nouveau vendeur

> Bonjour [Prénom],
>
> Voici comment préparer ton fichier de données pour l’application de gestion de marché (ça prend moins de 2 minutes) :
>
> **1. Créer ton fichier dans ton Google Drive :**
> Clique sur ce lien puis appuie sur le bouton bleu **« Créer une copie »** :
> 👉 [COLLE_ICI_TON_LIEN_AVEC_/copy]
>
> **2. Personnaliser ton atelier :**
> Dans le fichier qui vient de s’ouvrir, clique sur l’onglet **Configuration** tout en bas :
> * En **B2**, remplace *« Mon Atelier »* par le nom de ton entreprise (tu peux mettre un emoji devant, ex : *🕯️ Les Bougies de Sophie*).
> * En **B3**, indique **OUI** si tes prix incluent les taxes (TPS/TVQ) ou laisse **NON** si tu n’es pas inscrit aux taxes (tu pourras aussi changer ce réglage directement dans l’application).
>
> **3. Connecter ton fichier à l’application :**
> * Clique sur le bouton bleu **Partager** en haut à droite de ton fichier.
> * Ajoute mon adresse courriel (**[TON_ADRESSE@gmail.com]**) avec le rôle **Éditeur**, puis clique sur **Envoyer**.
> * Copie l’adresse web de ton fichier (en haut dans ton navigateur) et envoie-la-moi en réponse à ce message !
>
> Dès que je la reçois, j’active ton accès et je t’envoie ton lien personnel et ton code QR pour l’installer sur ton téléphone. 😊
