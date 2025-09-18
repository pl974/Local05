# Le Local 05 - Site Web Moderne

Site web moderne pour Le Local 05, tiers-lieu innovant au cœur du Buëch.

## 🚀 Stack Technologique

- **Vite** - Build tool ultra-rapide
- **React 19** - Framework frontend moderne
- **TypeScript** - Typage strict pour la robustesse
- **TailwindCSS 3.4** - Framework CSS utility-first
- **Framer Motion** - Animations fluides et performantes
- **Lucide React** - Icônes modernes et consistantes

## 🎨 Fonctionnalités

### ✨ Sections Principales
- **Hero** - Section d'accueil avec animations et statistiques
- **Services** - Présentation des services (Coworking, FabLab, Impression, Sérigraphie)
- **Tarifs** - Grilles tarifaires interactives avec onglets
- **Réalisations** - Showcase des projets et témoignages
- **Contact** - Formulaire de contact et informations

### 🎯 Fonctionnalités Avancées
- **Navigation responsive** avec menu mobile
- **Animations au scroll** avec Intersection Observer
- **Design system cohérent** avec palette de couleurs Le Local 05
- **Optimisé mobile-first** et entièrement responsive
- **SEO optimisé** avec meta tags complets
- **Performance optimisée** (bundle ~118KB gzippé)

## 🛠️ Installation et Développement

```bash
# Installation des dépendances
npm install

# Lancement du serveur de développement
npm run dev

# Build de production
npm run build

# Prévisualisation du build
npm run preview
```

## 📱 URL de Développement

Le site est accessible à l'adresse : http://localhost:5173/

## 🎨 Palette de Couleurs

Le site utilise la palette officielle du Local 05 :

- **Primary** - Bleu (#0284c7) - Innovation et technologie
- **Creative** - Vert (#22c55e) - Créativité et fabrication durable
- **Dynamic** - Rose (#ec4899) - Dynamisme et audace artistique
- **Solar** - Jaune (#eab308) - Optimisme et idées brillantes
- **Vitality** - Orange (#f97316) - Collaboration et énergie

## 📊 Performance

- **Démarrage dev** : ~313ms
- **Build production** : ~3.2s
- **Bundle CSS** : 35KB (6.4KB gzippé)
- **Bundle JS** : 388KB (118KB gzippé)

## 🔧 Structure du Projet

```
src/
├── components/
│   ├── layout/
│   │   ├── Navigation.tsx    # Navigation responsive
│   │   └── Footer.tsx        # Footer complet
│   ├── sections/
│   │   ├── Hero.tsx         # Section d'accueil
│   │   ├── Services.tsx     # Présentation des services
│   │   ├── Pricing.tsx      # Tarifs interactifs
│   │   ├── Achievements.tsx # Réalisations
│   │   └── Contact.tsx      # Contact et formulaire
│   └── ui/
│       ├── Button.tsx       # Composant bouton réutilisable
│       └── Icon.tsx         # Composant icône avec Lucide
├── hooks/
│   └── useIntersectionObserver.ts # Hook pour animations scroll
├── types/
│   └── index.ts            # Types TypeScript
├── utils/
│   ├── constants.ts        # Données et constantes
│   └── cn.ts              # Utilitaire classes CSS
└── App.tsx                # Composant principal
```

## 📝 Données

Toutes les données du site (services, tarifs, réalisations, contact) sont centralisées dans `src/utils/constants.ts` pour faciliter la maintenance et les mises à jour.

## 🌐 SEO et Accessibilité

- Meta tags optimisés pour le référencement
- Open Graph et Twitter Cards
- Navigation clavier
- Couleurs contrastées
- Animations respectueuses des préférences utilisateur

---

**Développé avec ❤️ pour Le Local 05**
*Tiers-lieu innovant au cœur du Buëch*
