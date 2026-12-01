# 🧵 Gestion de Marché Public — Application PWA

Application web mobile-first (Progressive Web App) conçue pour les artisans, créateurs et commerçants en marchés publics, salons et expositions. Elle permet d'enregistrer les ventes en temps réel, de gérer l'inventaire et de générer des rapports comptables compatibles QuickBooks directement depuis un Google Sheet.

---

## ✨ Fonctionnalités principales

* **🎄 Mode Marché (Caisse rapide) :**
  * Sélection automatique de l'événement du jour et création rapide de nouveaux marchés.
  * Choix du mode de paiement en un clic (**💵 Comptant** ou **📱 Interac**).
  * Filtrage par catégorie, recherche instantanée et masquage des articles épuisés.
  * Annulation instantanée d'une vente avec remise en stock automatique.
* **📦 Gestion d'Inventaire :**
  * Ajustement rapide des quantités (`−` / `+`), ajout, modification et suppression d'articles.
  * Gestion complète des catégories (ajout, renommage, suppression).
  * Enregistrement de ventes ponctuelles hors marché.
  * **🖨️ Fiche de pointage PDF :** Génération d'une feuille imprimable avec cases à cocher (`☐`) pour les marchés sans connexion Internet.
* **📊 Tableau de bord & Comptabilité :**
  * Indicateurs clés filtrables par année et par événement (Total des ventes, Articles vendus, Valeur du stock, répartition Comptant vs Interac).
  * Classement **Top 5** des meilleurs vendeurs et rendement comparatif par événement.
  * **📥 Export CSV compatible QuickBooks / Excel :** Interrupteur **Taxes incluses (TPS 5 % / TVQ 9,975 %)** synchronisé avec Google Sheets pour ventiler automatiquement le sous-total et les taxes.
* **❓ Guide & Installation intégrés :**
  * Icône d'aide dans l'en-tête générant à la volée le mode d'emploi personnalisé et le **code QR d'accès** pour installer l'application sur iOS et Android.

---

## 🏗️ Architecture technique (Multi-Locataire)

* **Frontend / PWA (`docs/`) :** Hébergé gratuitement sur **GitHub Pages**. Chaque vendeur dispose d'un sous-dossier dédié (`docs/carole/`, `docs/test/`, etc.) contenant son `manifest.json` et ses icônes Canva personnalisées (`icon-192.png`, `icon-512.png`).
* **Backend (`src/`) :** Moteur centralisé **Google Apps Script** géré via `clasp`.
* **Base de données & Registre :**
  * Un classeur central privé (**`Registre des tenants`**) associe chaque clé secrète (`PIN`) à l'ID du Google Sheet du vendeur.
  * Chaque vendeur conserve la propriété de son propre fichier Google Sheets (partagé en mode Éditeur avec le moteur central).

---

## 📁 Structure du dépôt

```text
├── docs/                   # Site statique GitHub Pages (PWA)
│   ├── index.html          # Redirection vers le commerçant principal
│   ├── carole/             # Icônes Canva, manifest et point d'entrée de Carole
│   └── test/               # Environnement de test isolé
├── src/                    # Code source Google Apps Script
│   ├── Code.js             # Routage, authentification multi-tenants et configuration
│   ├── ServerSide*.js      # Logique serveur (Inventaire, Ventes, Catégories)
│   ├── Index.html          # Interface principale Bootstrap 5 + QRCode.js
│   ├── Stylesheet.html     # Styles personnalisés
│   └── js-*.html           # État client, rendu DOM et actions
├── deploy.sh               # Script de déploiement automatisé via clasp
├── README.md               # Présentation générale du projet
└── README-ADMIN.md         # Procédure administrateur d'ajout d'un vendeur
```

---

## 🚀 Déploiement rapide

1. **Mettre à jour le serveur Google Apps Script :**
   Exécutez `./deploy.sh` dans le terminal (ou utilisez la tâche VS Code **`🚀 Déployer App`**).
2. **Mettre à jour les icônes ou pages statiques sur GitHub Pages :**
   ```bash
   git add .
   git commit -m "Mise à jour de l'application"
   git push
   ```
