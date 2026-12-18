# Règles du dépôt — WarLike Academy

## Ce dépôt

Une formation autonome dans le navigateur : parcours, leçons, quiz et mises en pratique. Site statique ; la progression reste dans le navigateur. Le schéma D1 de `migrations/` prépare une synchronisation qui n'est pas en service.

## Avant de proposer un changement

```sh
npm test
node tests/smoke.mjs
python3 -m unittest discover -s tests -p 'test_*.py'
```

## Interdit ici

- Effacer ou réécrire la progression enregistrée (WL-DATA-001). La clé `warlike-academy-demo-v1` est conservée et les anciennes progressions sont migrées ; un changement de format prévoit sa migration et son export.
- Valider une leçon sans que les deux réponses soient justes, ou marquer comme acquise une leçon que l'élève n'a pas faite.
- Une leçon sans explication, exemple, question, mise en pratique et correction : le modèle (`model.js`) et ses tests en dépendent.
- Présenter la synchronisation avec WarLike Server comme disponible (WL-HONEST-001).
- Reprendre le texte, les exemples ou les exercices d'un cours tiers : une référence se cite, elle ne se recopie pas (WL-REPO-004).
- Un script écrit dans la page, un `onclick="…"` ou une ressource d'un autre site : la politique est `script-src 'self'` (WL-WEB-004).

## Autorisations

- Travail sur branche dédiée ; cinq pull requests ouvertes au plus (WL-PR-005).
- Ouvrir une PR, fusionner, modifier `main`, déployer, appliquer une migration ou toucher à Cloudflare : autorisation explicite du propriétaire (WL-PR-006).

## Règles communes

Ce dépôt suit la bible de production WarLike (dépôt `WarLike-Bible-`). Quand les capacités changent, le README et la version changent dans la même PR (WL-WORK-004).
