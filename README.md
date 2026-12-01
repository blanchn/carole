# 🛍️ Gestion de Marchés & Inventaire — Application Web (PWA)

Une application web mobile-first légère et multi-utilisateurs conçue pour les artisans, créateurs et commerçants en marchés publics ou salons d'exposition. Elle transforme un simple fichier **Google Sheets** en un point de vente (POS) complet et un gestionnaire d'inventaire en temps réel.

---

## ✨ Fonctionnalités principales

### 1. 🎄 Mode Marché (Point de vente rapide)
* **Sélection automatique de l'événement :** Détecte automatiquement le marché du jour (ou permet d'en créer un nouveau à la volée).
* **Encaissement en 1 clic :** Suivi séparé des paiements **💵 Comptant** et **📱 Interac**.
* **Filtres instantanés :** Recherche en direct par nom d'article, filtrage par catégories personnalisables et masquage automatique des articles épuisés.
* **Correction rapide :** Historique des dernières ventes du marché avec annulation en un clic et remise en stock immédiate.

### 2. 📦 Gestion d'Inventaire & Mode Hors-Ligne
* **Ajustement rapide :** Modification directe des quantités (`−` / `+`), des prix et des catégories.
* **Ventes hors marché :** Enregistrement de ventes ponctuelles directement depuis l'atelier.
* **🖨️ Fiche de pointage PDF :** Génération instantanée d'une feuille imprimable avec cases à cocher (`☐`) correspondant au stock exact, idéale pour les lieux sans réseau cellulaire.

### 3. 📊 Tableau de bord & Statistiques
* **Filtres dynamiques :** Analyse par année et par événement.
* **Indicateurs clés :** Chiffre d'affaires total, répartition **Comptant vs Interac**, valeur totale du stock restant, **Top 5** des meilleures ventes et rendement comparatif par marché.

### 4. 🔐 Architecture Multi-Commerçants (Multi-Tenant) & PWA
* **Code unique, données isolées :** Chaque commerçant utilise son propre fichier **Google Sheets** et son propre titre/logo, relié au moteur central via une clé secrète unique (`?pin=...`).
* **Installation mobile (PWA) :** S'installe directement sur l'écran d'accueil iOS et Android avec icône personnalisée, sans passer par l'App Store.
* **Documentation & Code QR intégrés (`❓`) :** Génération dynamique d'un guide d'installation avec code QR personnalisé pour chaque vendeur.

---

## 🏗️ Architecture technique

* **Frontend (GitHub Pages — `/docs`) :** HTML5, Bootstrap 5, JavaScript Vanilla, manifestes PWA et icônes dédiées par commerçant.
* **Backend (Google Apps Script — `/src`) :** API serveur sans base de données externe, lecture/écriture sécurisée via `PropertiesService` et `SpreadsheetApp`.
* **Base de données :** Google Sheets (un fichier autonome par commerçant avec les onglets `Inventaire`, `Ventes`, `Événements`, `Catégories` et `Configuration`).

---

## 📁 Structure du dépôt

```text
├── docs/                  # Hébergement GitHub Pages (Frontend PWA)
│   ├── index.html         # Redirection principale
│   ├── carole/            # Espace PWA dédié (icônes + manifest)
│   └── test/              # Environnement de test isolé
├── src/                   # Code source Google Apps Script (clasp)
│   ├── Code.js            # Routage, authentification PIN et lecture des données
│   ├── ServerSide*.js     # Opérations CRUD (Inventaire, Ventes, Catégories)
│   ├── Index.html         # Interface principale
│   └── js-*.html          # Logique client, rendu UI et génération PDF/QR
├── deploy.sh              # Script automatisé de déploiement (clasp + Git)
└── README-ADMIN.md        # Guide d'intégration d'un nouveau commerçant
```

---

## 🚀 Déploiement rapide

1. **Mise à jour du serveur Google Apps Script :**
   ```bash
   ./deploy.sh "Description de la mise à jour"
   ```
   *(Ou via la tâche VS Code `🚀 Déployer App` / `Cmd + Shift + B`).*

2. **Mise à jour de l'interface GitHub Pages (`/docs`) :**
   ```bash
   git add .
   git commit -m "Mise à jour interface"
   git push
   ```

---

## 📖 Documentation administrateur

Pour ajouter un nouveau commerçant, générer son modèle Google Sheets (`/copy`), configurer ses icônes et activer sa clé d'accès dans `TENANTS`, consultez le fichier **[README-ADMIN.md](./README-ADMIN.md)**.
