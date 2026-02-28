# 🤝 Match'Emploi — Application Web

Application web React prête à déployer sur **Netlify** ou **Vercel**.

---

## 🚀 Déploiement en 5 minutes

### ✅ Option 1 — Netlify (recommandé)

1. **Crée un compte** sur [netlify.com](https://netlify.com) (gratuit)
2. Clique sur **"Add new site"** → **"Import an existing project"**
3. Connecte ton **GitHub** et importe ce dossier
4. Paramètres de build (Netlify les détecte automatiquement) :
   - **Build command** : `npm run build`
   - **Publish directory** : `dist`
5. Clique **"Deploy site"** ✅

👉 Ton site sera en ligne sur `https://ton-site.netlify.app`

---

### ✅ Option 2 — Vercel

1. **Crée un compte** sur [vercel.com](https://vercel.com) (gratuit)
2. Clique **"New Project"** → importe depuis GitHub
3. Vercel détecte automatiquement Vite — clique juste **"Deploy"** ✅

👉 Ton site sera en ligne sur `https://ton-site.vercel.app`

---

### ✅ Option 3 — Déploiement manuel (drag & drop)

Si tu ne veux pas utiliser GitHub :

```bash
# 1. Installe les dépendances
npm install

# 2. Construis le projet
npm run build

# 3. Un dossier "dist" est créé
```

Puis va sur **Netlify** → **"Sites"** → glisse-dépose le dossier `dist` directement ! 🎉

---

## 💻 Tester en local

```bash
npm install        # Installer les dépendances
npm run dev        # Lancer le serveur local
# → Ouvre http://localhost:5173
```

---

## 📁 Structure du projet

```
MatchEmploiWeb/
├── index.html              ← Page principale
├── vite.config.js          ← Config Vite
├── netlify.toml            ← Config Netlify (déjà prête ✅)
├── vercel.json             ← Config Vercel (déjà prête ✅)
├── package.json
└── src/
    ├── main.jsx            ← Point d'entrée
    ├── App.jsx             ← Routeur principal
    ├── index.css           ← Styles globaux
    ├── components/
    │   ├── PhoneShell.jsx  ← Enveloppe mobile sur desktop
    │   └── BottomNav.jsx   ← Barre de navigation
    ├── pages/
    │   ├── Accueil.jsx
    │   ├── ChoixRole.jsx
    │   ├── ProfilCandidat.jsx
    │   ├── RechercheOffres.jsx
    │   ├── MatchTrouve.jsx
    │   ├── RechercheCandidats.jsx
    │   └── TableauDeBord.jsx
    └── theme/
        └── index.js        ← Couleurs
```

---

## 🗺️ Navigation

```
/ (Accueil)
    ↓
/choix-role        ← Candidat ou Employeur ?
    ↓                      ↓
/profil-candidat   /recherche-candidats
    ↓                      ↓
/recherche-offres  /tableau-de-bord
    ↓
/match-trouve
```

---

## 🛠️ Technologies

| Technologie | Version | Usage |
|-------------|---------|-------|
| React | 18.2 | Interface utilisateur |
| React Router | 6.x | Navigation entre pages |
| Vite | 5.x | Bundler ultra-rapide |
| CSS natif | — | Styles inline |

---

## 🔧 Prérequis

- **Node.js** v18+ → [nodejs.org](https://nodejs.org)
- **npm** (inclus avec Node.js)

---

*Match'Emploi — Trouvez votre match parfait 🤝*
