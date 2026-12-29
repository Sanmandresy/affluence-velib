# Affluence Vélib

Trouver une station Vélib' avec des vélos ou des places libres, à partir des données en temps réel de [Paris Data](https://opendata.paris.fr/explore/dataset/velib-disponibilite-en-temps-reel/).

- Recherche sans tenir compte des accents ni des majuscules, et filtres de disponibilité
- Page de détail par station
- Recherche et filtre dans l'URL, donc partageables
- États de chargement, d'erreur, de quota dépassé et de liste vide

## Lancer le projet

```bash
bun install
bun start     # http://localhost:4200
bun run test
bun run build
```

## Stack

Angular 22 (signals, `httpResource`), TypeScript, Tailwind CSS 4, Vitest.

## Choix techniques

- **Un seul endroit connaît l'API** : `features/stations/data` convertit les réponses en `Station`. Les composants de `ui` ne font aucun appel.
- **Un appel par minute au maximum** : la source est mise à jour chaque minute, donc « Actualiser » n'apparaît qu'après ce délai.
- **Filtrage dans le navigateur** : l'API renvoie toutes les stations en une fois, la recherche ne coûte aucune requête.
- **30 stations à la fois** : afficher environ 1 500 cartes d'un coup ralentirait la page.
- **Pas de SSR** : les disponibilités changent en permanence et l'app n'a pas besoin de référencement.
