# 🧵 Gestion de Marché Public — Application Multi-Commerçants

Application web mobile-first conçue pour les artisans et commerçants en marchés publics. Elle permet de gérer l'inventaire, d'enregistrer les ventes en temps réel (même sans connexion Wi-Fi), d'analyser les statistiques par événement et d'exporter les données comptables (compatibles QuickBooks), le tout propulsé gratuitement par **GitHub Pages** et **Google Apps Script**.

---

## ✨ Fonctionnalités principales

### 1. 🎄 Onglet Marché (Point de vente rapide)
* **Sélection automatique de l'événement :** Détecte automatiquement le marché du jour (avec création rapide `+ Nouveau` et modification de date).
* **Encaissement en 1 clic :** Sélection du mode de paiement (**💵 Comptant** ou **📱 Interac**), filtrage par catégories et recherche instantanée.
* **Mode résilient « Sans Wi-Fi » (Hors-ligne) :** En cas de coupure réseau, l'application fonctionne sur son cache local et empile les ventes dans une file d'attente (`⏳ ventes en attente de réseau`), puis les synchronise automatiquement avec Google Sheets dès le retour du signal.
* **Correction d'erreur immédiate :** Annulation rapide dans *Dernières ventes* avec remise en stock automatique.

### 2. 📊 Onglet Ventes & Comptabilité
* **Indicateurs clés :** Total des ventes, nombre d'articles vendus, valeur du stock restant, et répartition **💵 Comptant vs 📱 Interac**.
* **Analyses visuelles :** Classement **Top 5 des meilleurs vendeurs** et tableau comparatif du **rendement par événement**.
* **Export CSV Comptable (QuickBooks / Excel) :** Téléchargement instantané des ventes filtrées par année et par événement.
* **Option Taxes incluses (TPS 5 % / TVQ 9,975 %) :** Interrupteur interactif sauvegardé dans l'onglet `Configuration` (`B3`) qui calcule et ventile automatiquement le sous-total, la TPS et la TVQ dans le fichier CSV.

### 3. 📦 Onglet Inventaire & Fiche PDF
* **Gestion complète du stock :** Ajustement rapide des quantités (`−` / `+`), ajout, modification, suppression et gestion des catégories (`🏷️ Catégories`).
* **Vente hors marché :** Enregistrement direct d'une vente ponctuelle depuis la liste d'inventaire.
* **Fiche de pointage PDF (`🖨️ Fiche PDF`) :** Génération d'une feuille imprimable avec cases à cocher (`☐`) correspondant exactement au stock disponible pour les lieux sans réseau.

### 4. 🔐 Architecture Multi-Commerçants & Personnalisation
* **Isolation stricte des données :** Chaque commerçant dispose de son propre Google Sheet privé, relié au moteur central via un **Registre des tenants** (`MASTER_SHEET_ID`) et protégé par une clé secrète longue (`?pin=...`).
* **Verrouillage de sécurité :** Écran de blocage (`🔒 Accès refusé`) si la clé est absente, invalide ou désactivée.
* **Identité visuelle sur mesure :** Sous-dossiers dédiés sur GitHub Pages (`docs/carole/`, `docs/test/`, etc.) avec icônes Canva et manifestes PWA dédiés pour l'installation sur écran d'accueil iOS/Android.
* **Guide & Code QR intégrés :** Bouton d'aide dans l'en-tête générant une page HTML autonome avec le code QR personnalisé du commerçant.

---

## 🏗️ Architecture & Structure du projet

```text
├── docs/                          # Vitrine PWA hébergée sur GitHub Pages
│   ├── index.html                 # Redirection automatique vers ./carole/
│   ├── carole/                    # Espace PWA dédié (icônes Canva + manifest)
│   └── test/                      # Environnement de test isolé
├── src/                           # Code source Google Apps Script (poussé via clasp)
│   ├── Code.js                    # Routage, authentification (Registre des tenants) et lecture
│   ├── ServerSideInventaire.js    # CRUD Inventaire
│   ├── ServerSideVentes.js        # CRUD Événements et Ventes
│   ├── ServerSideCategories.js    # CRUD Catégories
│   ├── Index.html                 # Squelette principal, écran verrouillé et bandeau hors-ligne
│   ├── html-marche.html           # Vue de l'onglet Marché
│   ├── html-ventes.html           # Vue de l'onglet Ventes & Comptabilité
│   ├── html-inventaire.html       # Vue de l'onglet Inventaire
│   ├── html-modals.html           # Fenêtres modales Bootstrap
│   ├── Stylesheet.html            # Feuille de style personnalisée
│   ├── js-state.html              # État global, sécurité et cache local hors-ligne
│   ├── js-draw.html               # Rendu dynamique de l'interface et des statistiques
│   └── js-actions.html          # Actions utilisateur, file d'attente réseau, export CSV et QR
├── deploy.sh                      # Script automatisé clasp push + deploy
├── README.md                      # Documentation générale du projet
└── README-ADMIN.md                # Procédure d'ajout et de gestion des commerçants (tenants)
```

---

## 🚀 Déploiement rapide

1. **Mettre à jour le moteur Google Apps Script :**
   ```bash
   ./deploy.sh
   ```
   *(Ou via la tâche VS Code `🚀 Déployer App` / `Cmd + Shift + B`)*.
2. **Mettre à jour la vitrine GitHub Pages :**
   ```bash
   git add .
   git commit -m "Mise à jour de l'application"
   git push
   ```

---

## 📖 Administration

Pour ajouter un nouveau commerçant, générer son lien de modèle `/copy` ou suspendre un accès, consultez le guide **[README-ADMIN.md](README-ADMIN.md)**.
