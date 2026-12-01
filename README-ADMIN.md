# 📋 Procédure : Ajouter un nouveau vendeur (Tenant)

Ce guide explique comment intégrer un nouveau commerçant (tenant) à l'application de gestion de marché sans dupliquer le code source.

---

## Étape 1 : Réception et préparation du Google Sheet du vendeur

1. **Envoyer le modèle :** Transmettez au vendeur le lien modèle se terminant par `/copy` (ex. `https://docs.google.com/spreadsheets/d/ID_DU_MODELE/copy`) afin qu'il crée une copie vierge dans son propre Google Drive.
2. **Vérifier le partage :** Assurez-vous que le vendeur a partagé sa copie avec votre adresse courriel Google (celle qui héberge le projet Apps Script) avec le rôle **Éditeur**.
3. **Récupérer l'ID du tableur :** Ouvrez son Google Sheet et copiez son identifiant unique à 44 caractères (situé entre `/d/` et `/edit` dans l'URL).
4. **Personnaliser la configuration :**
   * Vérifiez que l'onglet **`Configuration`** contient bien le nom de son atelier en cellule **`B2`** (ex. `🕯️ Les Bougies de Sophie`).
   * *(Optionnel)* Notez en **`B3`** et **`B4`** sa clé secrète et son lien complet pour vos archives personnelles (ces lignes sont ignorées par l'application).

---

## Étape 2 : Créer le dossier d'icônes sur GitHub (`docs/`)

*(À faire uniquement si le vendeur souhaite sa propre icône d'application sur l'écran d'accueil de son téléphone).*

1. **Créer les icônes dans Canva :**
   * Créez un visuel carré de **`512 × 512 px`** avec un fond plein (sans transparence).
   * Exportez deux fichiers PNG : **`icon-512.png`** (`512 × 512 px`) et **`icon-192.png`** (`192 × 192 px`).
2. **Dupliquer un dossier existant :**
   * Dans VS Code, dupliquez le dossier `docs/carole/` et renommez-le avec l'identifiant court du vendeur (ex. `docs/sophie/`).
   * Remplacez `icon-192.png` et `icon-512.png` dans `docs/sophie/` par les deux images Canva.
3. **Mettre à jour les métadonnées :**
   * Dans `docs/sophie/manifest.json` : modifiez `"name"` et `"short_name"`.
   * Dans `docs/sophie/index.html` : modifiez `<title>` et `apple-mobile-web-app-title`.
4. **Publier sur GitHub :**
   ```bash
   git add docs/sophie
   git commit -m "Ajout tenant sophie"
   git push
   ```

---

## Étape 3 : Générer une clé secrète et l'enregistrer dans Apps Script

1. **Générer une clé longue :** Créez un jeton aléatoire d'au moins 20 caractères (ex. `sophie_8a4b2c9d1e7f3a6b5c0d`).
2. **Ouvrir les propriétés du script :**
   * Allez sur Google Apps Script > **Paramètres du projet** (⚙️) > **Propriétés du script**.
3. **Mettre à jour `TENANTS` :** Ajoutez la nouvelle paire `"clé_secrète": "ID_DU_GOOGLE_SHEET"` dans l'objet JSON existant (veillez à ajouter une virgule après l'entrée précédente) :
   ```json
   {
     "test_7x9K2mP4qL8vR1wZ5nB3": "ID_SHEET_TEST",
     "carole_9f8a7b6c5d4e3f2a1b0c": "ID_SHEET_CAROLE",
     "sophie_8a4b2c9d1e7f3a6b5c0d": "ID_SHEET_SOPHIE"
   }
   ```
4. **Enregistrer :** Cliquez sur **Enregistrer les propriétés du script**. *(Aucun redéploiement `./deploy.sh` n'est requis).*

---

## Étape 4 : Tester et envoyer le Code QR au vendeur

1. **Ouvrir le lien complet :**
   ```text
   https://VOTRE_NOM.github.io/gestion-marches/sophie/?pin=sophie_8a4b2c9d1e7f3a6b5c0d
   ```
2. **Vérifier l'affichage :** Contrôlez que le titre de l'onglet `Configuration` (`B2`) et les articles s'affichent correctement.
3. **Générer le guide et le Code QR :**
   * Cliquez sur le bouton **`❓`** en haut à droite de l'application.
   * Copiez le lien direct ou cliquez sur **🖨️ Imprimer / PDF** pour remettre au vendeur sa fiche d'installation personnalisée avec son code QR prêt à scanner.

---

## ✉️ Modèle de message d'accueil à envoyer au vendeur

> Bonjour [Prénom],
>
> Voici comment préparer ton fichier de données pour l’application de gestion de marché (moins de 2 minutes) :
>
> **1. Créer ton fichier dans ton Google Drive :**
> Clique sur ce lien puis appuie sur le bouton bleu **« Créer une copie »** :
> 👉 [LIEN_DU_MODELE_AVEC_/copy]
>
> **2. Personnaliser le nom de ton atelier :**
> Dans le fichier qui vient de s’ouvrir, clique sur l’onglet **Configuration** tout en bas et remplace *« Mon Atelier »* (case **B2**) par le nom de ton entreprise (ex : *🕯️ Les Bougies de Sophie*).
>
> **3. Connecter ton fichier à l’application :**
> * Clique sur le bouton bleu **Partager** en haut à droite de ton fichier.
> * Ajoute mon adresse courriel (**[TON_ADRESSE@gmail.com]**) avec le rôle **Éditeur**, puis clique sur **Envoyer**.
> * Copie l’adresse web de ton fichier et envoie-la-moi en réponse à ce message !
>
> Dès réception, j’active ton accès et je t’envoie ton lien personnel et ton code QR pour l’installer sur ton téléphone.
