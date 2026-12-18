# WarLike Academy

Formation autonome dans le navigateur : https://warlike-academy.pages.dev/.

## Édition enrichie — novembre 2026

**8 parcours, 27 leçons** :

| Parcours | Niveau |
| --- | --- |
| JavaScript & TypeScript | Débutant |
| C# pour WarLike Engine | Débutant |
| Production dans WarLike Studio | Débutant |
| Modélisation & Rig 3D | Débutant |
| Premiers pas dès 5 ans | Découverte avec un accompagnant |
| Préparer un comportement WarScript | Pratique, pseudocode |
| Construire son premier projet | Pratique |
| Créer ton premier jeu · Référence Brackeys | Débutant · atelier dans Engine |

Les douze leçons initiales et leurs quiz sont conservés et enrichis. Chaque leçon propose une explication, un exemple, une question de connaissance, une mise en pratique distincte, une correction et un petit défi à réaliser. Les deux réponses doivent être justes pour valider une nouvelle leçon. Les validations anciennes sont préservées.

- Catalogue avec recherche et filtre par niveau.
- Choix libre du parcours et des leçons, boutons précédent/suivant et progression visible.
- Reprise exacte de la dernière leçon depuis le tableau de bord ; reprise d’un parcours à sa première leçon non validée.
- Export/restauration JSON de la progression et de la position, avec validation et confirmation avant remplacement. Export brut disponible si le stockage est illisible.
- Conservation de la clé `warlike-academy-demo-v1` et migration des anciennes progressions.
- Écriture enregistrée avant confirmation de validation ; détection d’une progression modifiée dans un autre onglet pour éviter son écrasement.

- **Notes personnelles** par leçon (2 000 caractères), enregistrées avec la progression.
- **Leçons à revoir** : étoile sur une leçon, liste sur le tableau de bord.
- **Série de jours** et leçons validées sur 7 jours, à partir d’un journal des dates de validation (tenu depuis cette version ; les validations plus anciennes n’ont pas de date).
- **Révision** : cinq questions tirées au hasard parmi les leçons déjà validées. Le résultat n’est pas enregistré et ne change pas la progression.
- **Recherche dans les leçons** depuis le catalogue, avec ouverture directe de la leçon.
- **Temps restant estimé** par parcours et parcours conseillé sur le tableau de bord. Les durées restent indicatives.
- **Récapitulatif imprimable** de la progression ; ce n’est ni un diplôme ni une certification.

Les sauvegardes antérieures se chargent sans changement : `notes`, `marks` et `log` sont facultatifs.

## Exécution et validation

Servir la racine par HTTP statique ou Cloudflare Pages, sans compilation. Aucune dépendance distante. `courses.js` contient les cours initiaux ; `enrich-courses.js` les complète ; `game-development-course.js` ajoute le parcours pratique de création de jeux ; `model.js` contrôle les progressions et `app.js` affiche le parcours.

```sh
node tests/smoke.mjs
node --check app.js
node --check model.js
node --test tests/model.test.mjs tests/batch-notes-review.test.mjs
python3 -m unittest discover -s tests -p 'test_*.py' -v
```

Essais navigateur réalisés : validation des deux questions du parcours dès 5 ans, navigation à la leçon suivante, rechargement et reprise exacte. Imports/exports de fichiers et ergonomie mobile restent à éprouver sur les appareils cibles.

## Périmètre

Suivi personnel local, sans compte Keys ni synchronisation Server. Aucune certification officielle. Les réponses sont disponibles dans la page et les corrections ne sont pas des évaluations sécurisées. Les exemples sont à lire et adapter : **aucun code étudiant n’est exécuté**. Le parcours préparatoire WarScript et les ateliers pour enfants utilisent explicitement du pseudocode, pas une API exécutable du moteur.

Les migrations SQL restent des fondations non appliquées automatiquement. L’authentification, les rôles enseignants, l’édition des cours côté serveur et la synchronisation sont décrits dans [le plan d’intégration](docs/INTEGRATION.md).

### Navigation depuis la progression

Le bouton indique « Commencer » pour un parcours sans leçon validée, « Continuer » pour un parcours en cours et « Revoir le parcours » une fois terminé. La prochaine leçon est indiquée à côté du bouton, séparé de la barre par une zone d’actions. L’ouverture depuis une carte ramène en haut de la leçon et place le focus sur son titre.

## Référence pédagogique Brackeys

Les formations de création de jeux s’appuient sur une progression par petits résultats : jouer, observer, modifier une mécanique, vérifier son résultat, puis créer une variante. Les ressources officielles Brackeys sont citées ; les explications françaises et les exercices sont adaptés à WarLike.

Le premier parcours suit la mission native Trois lanternes : lancement, scène, minuteur, collecte, conditions et export. Chaque leçon présente un objectif, des manipulations dans les menus réels, un résultat attendu, un exemple, deux questions et un défi. La validation exige aussi une confirmation personnelle de réalisation de l’atelier. Cette confirmation n’est pas un test automatique du jeu ouvert dans Engine.

La progression des sept parcours existants conserve ses identifiants et ses index. Les durées sont indicatives. Les critères de rédaction et les références 2D/3D sont décrits dans [la méthode de formation](docs/PEDAGOGIE.md).

## Version et politique de sécurité

Version 0.1.0 (`package.json`). Le site est servi avec la politique de `_headers` : scripts de ce site uniquement, rien d'un autre site. `npm test` lance les tests du modèle et `tests/policy.test.mjs`, qui vérifie que la page respecte cette politique.
