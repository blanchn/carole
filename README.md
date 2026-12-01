# 🧵 Gestion de Marché Public — Application PWA Multi-Locataire

Application web progressive (PWA) légère et installable sur mobile, conçue pour les artisans, créateurs et exposants en marchés publics ou salons. Elle permet de gérer l'inventaire, d'enregistrer les ventes sur place en un clic (ou en lot avec rabais) et d'analyser le rendement financier, en utilisant **Google Sheets** comme base de données.

---

## ✨ Fonctionnalités principales

### 1. 🎄 Onglet Marché (Point de vente sur place)
* **Sélection automatique de l'événement :** Détecte automatiquement le marché du jour ou permet d'en créer un nouveau (`+ Nouveau`).
* **Vente rapide en 1 clic :** Sélection du mode de paiement (**💵 Comptant** ou **📱 Interac**), recherche instantanée sans accents, filtrage par catégorie et masquage automatique des articles épuisés.
* **🛒 Mode Lot sur la grille :** Interrupteur permettant de composer un panier multi-articles directement depuis les boutons de la grille, avec calcul en temps réel de la **valeur régulière**, du **rabais accordé** et déduction automatique du stock lors de l'encaissement.
* **Bilan de caisse en direct :** Suivi instantané du **Total du marché**, de l'argent **💵 Comptant en caisse** et des virements **📱 Interac reçus** pour l'événement sélectionné.
* **Annulation rapide :** Bouton `🗑️` dans l'historique récent pour annuler une erreur de saisie et remettre l'article en stock.

### 2. 📊 Onglet Ventes & Comptabilité
* **Indicateurs clés (KPI) :** Total des ventes, nombre d'articles vendus, valeur totale de l'inventaire restant et répartition **Comptant vs Interac**.
* **Analyses visuelles :** Classement **Top 5 des meilleurs vendeurs** avec barres de progression et tableau comparatif du **rendement par événement**.
* **Export CSV & Taxes (TPS/TVQ) :** Téléchargement instantané d'un fichier `.csv` (UTF-8 BOM) compatible avec **QuickBooks, Wave, Sage et Excel**. Un interrupteur interactif **Taxes incluses (TPS/TVQ)** permet d'activer ou désactiver la ventilation automatique (`Sous-total`, `TPS 5 %`, `TVQ 9,975 %`) et sauvegarde la préférence dans Google Sheets.

### 3. 📦 Onglet Inventaire
* **Gestion mobile complète :** Ajustement rapide des quantités (`−` / `+`), modification des fiches produits, gestion des catégories (`🏷️ Catégories`) et filtres de stocks faibles (`≤ 2`).
* **Vente hors marché :** Boutons `💵` et `📱` directement sur chaque ligne pour enregistrer une vente ponctuelle.
* **🖨️ Fiche PDF hors-ligne :** Génération d'une feuille de pointage imprimable avec cases à cocher (`☐`) correspondant au stock exact pour les lieux sans réseau.

### 4. 🛡️ Sécurité, Hors-Ligne & Aide intégrée
* **Mode résilient « Sans Wi-Fi » :** Cache local des données au démarrage et **file d'attente automatique** (`#syncBanner`) qui stocke les ventes en cas de coupure réseau et les synchronise dès le retour du signal.
* **Verrouillage par clé secrète :** Écran d'accès refusé si la clé (`?pin=...`) est manquante, invalide ou suspendue.
* **Guide & Code QR intégrés :** Icône d'aide dans l'en-tête ouvrant le manuel d'utilisation avec le **code QR personnalisé** du commerçant pour une installation rapide sur iPhone et Android.

---

## 🏗️ Architecture technique

L'application repose sur une architecture hybride gratuite et sans serveur dédié :
* **Frontend PWA (`docs/<commercant>/`) :** Hébergé sur **GitHub Pages**, chaque commerçant dispose de son sous-dossier contenant son `manifest.json`, ses icônes Canva (`192×192` et `512×512`) et une page conteneur plein écran.
* **Backend & Interface (`src/`) :** Déployé via **Google Apps Script** (`clasp`), le code est découpé en modules clairs (`Index.html`, `html-marche.html`, `html-ventes.html`, `html-inventaire.html`, `html-modals.html`, `js-state.html`, `js-draw.html`, `js-actions.html`, `Stylesheet.html` et fichiers `.js` serveur).
* **Base de données Multi-Locataire :** Un classeur privé **`Registre des tenants`** associe chaque clé secrète (`PIN`) à l'ID du Google Sheet du commerçant correspondant.

---

## 🚀 Déploiement (Développeur)

```bash
# 1. Pousser les fichiers src/ vers Google Apps Script et créer une nouvelle version déployée
./deploy.sh

# 2. Publier les mises à jour de vitrines/icônes GitHub Pages
git add .
git commit -m "Mise à jour de l'application"
git push
```

Pour ajouter un nouveau vendeur ou gérer les accès, consultez le guide **[README-ADMIN.md](README-ADMIN.md)**.
