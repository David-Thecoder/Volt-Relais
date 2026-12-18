# Volt-Relais — Sources pour Windows

## Démarrer

Extraire toute l’archive dans un nouveau dossier. Conserver la version précédente du site à part. Installer Node.js 24 avec npm si nécessaire. Ouvrir LANCER-VOLT-RELAIS.cmd depuis le dossier extrait.

Le lanceur installe les dépendances si elles manquent, vérifie le code Astro, compile le site sur le PC puis ouvre http://127.0.0.1:4321/. Il démarre les contrôles Playwright et crée les captures test-*.jpg dans le dossier du projet. Laisser la fenêtre ouverte pendant la consultation. Utiliser Ctrl+C pour arrêter le serveur. Si un autre serveur utilise déjà le port 4321, le lanceur le laisse intact et indique le conflit.

La première installation nécessite Internet. Le lanceur cherche le module Playwright local ou celui de Playwright MCP. À défaut, il installe Playwright dans .qa. Il privilégie Chrome ou Edge déjà installé. Les variables CHROME_PATH et PW_PATH permettent d’indiquer d’autres chemins. Les tests interceptent les liens de discussion et ne transmettent aucun message. Aucune compilation ou recette de cette version n’a été effectuée dans le cloud.

## Commandes manuelles

```powershell
npm ci
npm run check
npm run build
npm run preview
```

Pour le développement, npm run dev écoute sur la même adresse. Pour tester un serveur actif depuis une seconde fenêtre PowerShell avec Playwright installé dans le projet, utiliser les commandes suivantes.

```powershell
$env:TEST_URL = 'http://127.0.0.1:4321'
npm run qa
```

## Dossiers

- src/data/generators.ts contient les produits et le contact. src/data/stock.json contient les prix et quantités fictifs.
- src/components/Arrival.astro présente trois scènes. Astro optimise la nouvelle photo de réception lors de la compilation locale.
- src/components/Budget.vue utilise Vue et Lucide. src/components/Booking.astro prépare le message et utilise Framer Motion pour l’ouverture.
- src/lib/showroom.ts utilise Three.js et GSAP ScrollTrigger. Le projet reprend le principe d’un objet persistant piloté par le défilement.
- src/components/Glow.tsx est le seul composant React. Il réserve ShaderGradient et son moteur React Three Fiber aux grands écrans lorsque la section est visible.
- src/styles/relais.css complète la feuille de style initiale avec les utilitaires Tailwind.
- SPEC.md et PLAN.md détaillent la conception et la recette.

## Raccordement facultatif à Laravel

L’archive initiale ne contenait pas le serveur PHP. Le prototype fonctionne seul. Pour activer la comparaison de prix, copier laravel/volt-relais.php dans le dossier routes de l’application Laravel et ajouter dans routes/api.php la ligne suivante.

```php
require __DIR__.'/volt-relais.php';
```

Le fichier PHP cherche src/data/stock.json dans le dossier parent de l’application Laravel. Si nécessaire, configurer services.volt_relais.stock avec le chemin absolu de la grille. Dans le projet Astro, renseigner PUBLIC_API_BASE_URL dans .env avec l’origine de l’API, par exemple http://127.0.0.1:8017, puis reconstruire. Autoriser l’origine locale du site dans la configuration CORS du serveur. La route facultative GET /api/volt-relais/estimation reçoit seulement le modèle, le mode et la durée. Elle ne réserve aucune unité.

## Références de travail

Les méthodes de conception, les exemples de mouvement et les outils de revue ont servi de références. Seules les dépendances applicatives figurent dans package.json.

- [Impeccable](https://github.com/pbakaus/impeccable), [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [Taste](https://github.com/Leonxlnx/taste-skill) et [GStack](https://github.com/garrytan/gstack)
- [Meng To](https://github.com/MengTo/Skills), [GSAP](https://github.com/greensock/gsap-skills), [LottieFiles](https://github.com/LottieFiles/motion-design-skill) et [Emil Kowalski](https://emilkowal.ski/ui/you-dont-need-animations)
- [ShaderGradient](https://github.com/ruucm/shadergradient) et [React Three Fiber](https://github.com/pmndrs/react-three-fiber)
