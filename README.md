# 🧵 Gestion de Marchés & Inventaire (PWA + Google Apps Script)

Application web progressive (PWA) légère et optimisée pour mobile permettant aux artisans et exposants de gérer leur inventaire, enregistrer leurs ventes en marché (Comptant et Interac) et analyser leurs revenus en temps réel depuis un téléphone ou une tablette.

---

## ✨ Fonctionnalités principales

* **🎄 Mode Marché (Vente rapide sur place) :**
  * Sélection automatique de l'événement du jour et création/modification d'événements.
  * Choix du mode de paiement (**💵 Comptant** ou **📱 Interac**).
  * Filtrage instantané par catégorie dynamique, recherche rapide et masquage des articles épuisés.
  * Historique des dernières ventes avec date, heure, mode de paiement et annulation en un clic (`🗑️`).
* **📦 Gestion d'Inventaire & Hors-ligne :**
  * Ajustement rapide des quantités (`−` / `+`), ajout, modification et suppression d'articles.
  * Gestion complète des catégories (ajout, renommage avec mise à jour automatique des articles, suppression).
  * Ventes ponctuelles hors marché (`💵` / `📱`).
  * **🖨️ Fiche de pointage PDF :** Génération d'une feuille imprimable avec cases à cocher (`☐`) correspondant au stock réel pour les marchés sans réseau cellulaire.
* **📊 Statistiques & Bilan des ventes :**
  * Filtrage par année et par événement (incluant les ventes ponctuelles).
  * Indicateurs clés : Chiffre d'affaires, répartition **Comptant vs Interac**, articles vendus et valeur du stock restant.
  * Classement **Top 5** des meilleures ventes et comparatif de rendement par marché.
* **❓ Guide intégré & Code QR à la volée :**
  * Bouton d'aide intégré générant automatiquement le lien d'accès, le code QR d'installation mobile et le mode d'emploi imprimable pour chaque vendeur.

---

## 🏗️ Architecture technique

L'application repose sur une architecture **Multi-Locataire (Multi-Tenant)** sans serveur payant :

1. **Frontend PWA (`docs/`) :** Hébergé gratuitement sur **GitHub Pages**. Chaque vendeur dispose de son propre sous-dossier (`docs/carole/`, `docs/test/`, etc.) avec son `manifest.json` et ses icônes Canva personnalisées (`192×192` et `512×512`).
2. **Backend (`src/`) :** Propulsé par **Google Apps Script** (déployé avec `clasp` via `./deploy.sh`).
3. **Registre & Données :**
   * Un Google Sheet central privé (**`Registre des tenants`**, référencé via `MASTER_SHEET_ID` dans les Propriétés du script) associe chaque clé secrète (`PIN`) à la feuille Google Sheets du vendeur et gère son statut (`Actif` : `OUI`/`NON`).
   * Chaque vendeur possède son propre fichier Google Sheets (partagé en mode *Éditeur* avec le compte moteur) contenant ses 5 onglets : `Inventaire`, `Ventes`, `Événements`, `Catégories` et `Configuration`.

---

## 📁 Structure du projet

```text
├── docs/                   # Site GitHub Pages (PWA)
│   ├── index.html          # Redirection vers le dossier par défaut
│   ├── carole/             # Icônes Canva, manifest et wrapper iframe (Carole)
│   └── test/               # Icônes Canva, manifest et wrapper iframe (Test)
├── src/                    # Code source Google Apps Script
│   ├── Code.js             # Routage, authentification PIN via Registre des tenants et lecture
│   ├── ServerSide*.js      # Opérations CRUD (Inventaire, Ventes, Catégories)
│   ├── Index.html          # Interface utilisateur Bootstrap 5
│   ├── css.html            # Styles personnalisés
│   ├── js-state.html       # État global, gestion du PIN (localStorage) et chargement
│   ├── js-draw.html        # Rendu dynamique des vues, filtres et statistiques
│   └── js-actions.html     # Actions utilisateur, fiche PDF et documentation QR
├── deploy.sh               # Script de déploiement automatisé (clasp push & deploy)
├── README.md               # Documentation générale du projet
└── README-ADMIN.md         # Guide d'ajout d'un nouveau vendeur (Tenant)
```

---

## 🚀 Déploiement

Pour pousser les modifications du code source (`src/`) vers Google Apps Script :

```bash
./deploy.sh "Description de la mise à jour"
```
*(Ou via la tâche VS Code **`🚀 Déployer App`** avec `Cmd + Shift + B`).*

Pour ajouter un nouveau vendeur, consultez le guide **[README-ADMIN.md](README-ADMIN.md)**.
