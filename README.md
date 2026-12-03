# 🧵 Gestion de Marché Public — Application PWA Multi-Locataire

Application web progressive (PWA) légère et installable sur mobile, conçue pour les artisans, créateurs et exposants en marchés publics ou salons. Elle permet de gérer l'inventaire, d'enregistrer les ventes sur place en un clic (ou en lot avec rabais), de suivre le fond de caisse et les dépenses, et d'analyser le rendement financier, en utilisant **Google Sheets** comme base de données.

---

## ✨ Fonctionnalités principales

### 1. 🎄 Onglet Marché (Point de vente sur place)

* **Sélection automatique & synchronisée de l'événement :** Barre compacte sur une ligne qui détecte automatiquement le marché du jour, synchronise l'événement sélectionné avec l'onglet *Ventes*, et permet d'en créer un nouveau (`+ Nouveau`) ou d'ouvrir le tiroir `📅` pour ajuster sa date, saisir le **💵 fond de caisse initial** et noter les **🧾 dépenses du marché**.
* **Vente rapide en 1 clic sur grille tactile :** Grille compacte à 3 colonnes sur cellulaire avec sélection du mode de paiement (**💵 Comptant** ou **📱 Interac**), recherche instantanée pliable (`🔍 Chercher`), filtrage par catégorie et masquage automatique des articles épuisés.
* **🛒 Mode Lot sur la grille :** Interrupteur permettant de composer un panier multi-articles directement depuis les boutons de la grille, avec calcul en temps réel de la **valeur régulière**, du **rabais accordé** et déduction automatique du stock lors de l'encaissement.
* **Bilan de caisse en direct :** Suivi instantané du **Total** des ventes, de l'argent **💵 en Caisse** (incluant le fond de caisse de départ) et des virements **📱 Interac** pour l'événement sélectionné.
* **Correction & Annulation en 1 clic :** Dans *Ventes du marché*, cliquez directement sur l'icône **💵 / 📱** pour corriger une erreur de mode de paiement sans refaire la vente, ou sur `🗑️` pour annuler (y compris un lot complet) et remettre automatiquement les articles en stock.

### 2. 📊 Onglet Ventes & Comptabilité

* **Indicateurs clés (KPI) :** Total des ventes, nombre d'articles vendus, valeur totale de l'inventaire restant, répartition **Comptant vs Interac**, ainsi que le total des **🧾 Dépenses** et le **✨ Profit net** (`Ventes − Dépenses`).
* **Analyses visuelles pliables :** Sections compactes dépliables d'un clic pour le classement **🏆 Top 5 des meilleurs vendeurs**, le **📅 Rendement par événement** (avec colonnes *Ventes*, *Dép.* et *Profit*) et le détail **📦 Par article**.
* **Historique complet & Export CSV (TPS/TVQ) :** Tableau ergonomique sur 2 lignes (événement/date + article/lot), correction rapide **💵 / 📱** et téléchargement d'un fichier `.csv` (UTF-8 BOM) compatible avec **QuickBooks, Wave, Sage et Excel** avec interrupteur **Taxes (TPS/TVQ)** synchronisé sur Google Sheets.

### 3. 📦 Onglet Inventaire

* **Gestion mobile épurée :** Formulaire **+ Ajouter un article** pliable par défaut, compteur clair (`X en stock (Y produits)`), ajustement rapide des quantités (`−` / `+`), modification des fiches produits, gestion des catégories (`🏷️ Catégories`), recherche pliable (`🔍 Chercher`) et filtre de stocks bas (`≤ 2`).
* **Vente hors marché sécurisée :** Boutons `💵` et `📱` directement sur chaque ligne avec confirmation avant enregistrement sous *Vente ponctuelle*.
* **🖨️ Fiche PDF hors-ligne :** Génération d'une feuille de pointage plein écran imprimable avec cases à cocher (`☐`) correspondant au stock exact pour les lieux sans réseau.

### 4. 🛡️ Sécurité, Hors-Ligne & Aide intégrée

* **Mode résilient « Sans Wi-Fi » :** Ouvrez l'application une première fois avec réseau (Wi-Fi ou données cellulaires) avant d'entrer dans la salle et gardez-la ouverte : si le réseau coupe pendant le marché, le cache local et la **file d'attente automatique** (`#syncBanner`) enregistrent toutes vos ventes et les synchronisent dès le retour du signal. En cas d'ouverture à froid sans réseau, le Service Worker (`sw.js`) affiche un écran d'accueil personnalisé avec reconnexion automatique.
* **Identité visuelle personnalisée :** Transmission automatique de l'icône Canva (`&icon=`) du commerçant dans l'en-tête de l'application et le favicon du navigateur.
* **Guide & Code QR intégrés :** Icône d'aide dans l'en-tête ouvrant le manuel d'utilisation plein écran avec le **code QR personnalisé** du commerçant pour une installation rapide sur iPhone et Android.

---

## 🏗️ Architecture technique

L'application repose sur une architecture hybride gratuite et sans serveur dédié :

* **Frontend PWA (`docs/<commercant>/`) :** Hébergé sur **GitHub Pages**, chaque commerçant dispose de son sous-dossier contenant son `manifest.json`, son Service Worker (`sw.js`), ses icônes Canva (`192×192` et `512×512`) et une page conteneur plein écran transmettant `pin`, `parentUrl` et `icon`.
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
