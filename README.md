# 🧵 Gestion de Marchés & Inventaire Artisanal (PWA)

Application web mobile-first (Progressive Web App) conçue pour aider les artisans et exposants à gérer leurs **ventes en direct**, leur **inventaire** et leurs **statistiques annuelles** lors des marchés, salons et expositions.

---

## ✨ Fonctionnalités principales

* **🎄 Mode Marché (Vente rapide sur place) :**
  * Sélection automatique de l'événement du jour (avec gestion des dates multi-jours).
  * Enregistrement des ventes en un clic avec choix du mode de paiement (**💵 Comptant** ou **📱 Interac**).
  * Filtres instantanés par catégorie, recherche rapide et masquage automatique des articles épuisés.
  * Annulation immédiate en cas d'erreur de clic (remise en stock automatique).
* **📦 Gestion d'Inventaire & Fiche Hors-Ligne :**
  * Ajustement rapide des quantités (`−` / `+`), ajout, modification et gestion des catégories personnalisées.
  * Ventes ponctuelles hors événement enregistrées directement depuis l'inventaire.
  * **🖨️ Fiche de pointage PDF :** Génération d'une feuille imprimable avec cases à cocher (`☐`) adaptée aux lieux sans réseau cellulaire ni Wi-Fi.
* **📊 Tableau de bord & Statistiques :**
  * Bilan financier filtrable par **année** et par **événement**.
  * Répartition **Comptant vs Interac**, valeur totale du stock restant, **Top 5** des meilleures ventes et comparatif par marché.
* **❓ Guide & Installation QR intégrés :**
  * Bouton d'aide générant à la volée une page web avec mode d'emploi, lien direct copiable et **code QR personnalisé** pour installation sur iOS et Android.

---

## 🏗️ Architecture technique (Multi-Locataire)

* **Frontend / PWA :** HTML5, Bootstrap 5, JavaScript vanilla, hébergé gratuitement sur **GitHub Pages** (`docs/`). Chaque exposant dispose de son propre sous-dossier (`docs/<vendeur>/`) pour afficher son icône Canva et son `manifest.json` sur l'écran d'accueil.
* **Backend :** **Google Apps Script** (`src/`), exposé en Web App (`doGet` + `google.script.run`).
* **Base de données & Registre Maître :**
  * Chaque exposant possède son propre classeur **Google Sheets** (partagé en mode *Éditeur* avec le compte moteur), contenant ses données et son titre personnalisé (`Configuration!B2`).
  * Un classeur privé **Registre Maître** (`MASTER_SHEET_ID`) associe chaque clé secrète (`PIN`) à la feuille du vendeur et permet d'activer ou suspendre un accès (`OUI` / `NON`) sans modifier le code.

---

## 📂 Structure du projet

```text
├── docs/                   # Site statique GitHub Pages (PWA)
│   ├── index.html          # Redirection automatique vers ./carole/
│   ├── carole/             # Dossier PWA personnalisé (icônes Canva + manifest)
│   └── test/               # Environnement de test isolé
├── src/                    # Code source Google Apps Script
│   ├── appsscript.json     # Configuration du projet et permissions Web App
│   ├── Code.js             # Routage, authentification Registre Maître et lecture
│   ├── ServerSideInventaire.js
│   ├── ServerSideVentes.js
│   ├── ServerSideCategories.js
│   ├── Index.html          # Structure de l'interface
│   ├── css.html            # Styles personnalisés
│   ├── js-state.html       # État global et gestion de la clé secrète
│   ├── js-draw.html        # Rendu dynamique de l'interface
│   └── js-actions.html     # Actions utilisateur, impression PDF et aide QR
├── deploy.sh               # Script automatisé de déploiement (clasp push & deploy)
├── README.md               # Documentation générale du projet
└── README-ADMIN.md         # Guide d'intégration d'un nouveau vendeur
```

---

## 🚀 Déploiement et maintenance

1. **Déployer les modifications vers Google Apps Script :**
   ```bash
   ./deploy.sh "Description de la mise à jour"
   ```
   *(Ou via la tâche VS Code **`🚀 Déployer App`** / `Cmd + Shift + B`).*
2. **Publier les modifications de `docs/` sur GitHub Pages :**
   ```bash
   git add .
   git commit -m "Description de la mise à jour"
   git push
   ```

👉 Pour ajouter un nouvel exposant, consultez le guide détaillé dans **[README-ADMIN.md](./README-ADMIN.md)**.
