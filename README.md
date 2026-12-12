# TP5 Autonome : CampusActivités (IAIL S5)

* **Réalisé par :** Inssaf Elmontadir
* **Filière :** IAIL S5 — Faculté des Sciences Appliquées, Ouarzazate
* **Encadré par :** Pr. OMARI Kamal
* **Année universitaire :** 2026–2027

Application mobile développée avec React Native et Expo Router pour la gestion et la consultation des activités de la FSA Ouarzazate.

## 1. Différence entre Tabs, Stack, route `[id]` et paramètre de recherche

* **Tabs (`(tabs)`)** : Permet une navigation horizontale entre les sections principales de l'application au même niveau hiérarchique (Accueil, Activités, Infos).
* **Stack (`_layout.tsx`)** : Gère une pile d'écrans (navigation hiérarchique) permettant d'empiler une nouvelle vue par-dessus l'écran actuel avec un bouton de retour.
* **Route dynamique (`[id].tsx`)** : Désigne une ressource unique et précise (ex: `/activites/a1`). L'identifiant fait partie intégrante du chemin de l'URL.
* **Paramètre de recherche (`?categorie=...`)** : Modifie l'affichage ou filtre les données d'une même page (`/activites`) sans changer de route ni créer de nouveau fichier.

## 2. Fiche de tests

| Essai | Observation attendue | Résultat |
| :--- | :--- | :---: |
| Filtre sans critère (`/activites`) | Les 6 activités apparaissent | Réussi |
| Filtre `?categorie=atelier&disponibles=1` | 2 ateliers affichés (Atelier Expo et UX mobile) | Réussi |
| Détail `/activites/a1` | Affichage complet d'Atelier Expo (3 places libres) | Réussi |
| Détail `/activites/inconnu` | Message « Activité introuvable » sans crash | Réussi |
| Retour après navigation | Retour à l'écran précédent | Réussi |
| Retour depuis accès direct | Redirection vers `/activites` via `router.replace` | Réussi |

## 3. Réponses aux questions de réflexion

1. **Différence entre `[id]` et `?categorie=atelier` :** `[id]` identifie une entité unique (une fiche précise), tandis que `?categorie=atelier` est un critère de filtrage optionnel appliqué à une collection d'éléments sur la même page.
2. **Pourquoi le détail n'est pas un 4ème onglet :** Les onglets (Tabs) sont réservés aux rubriques globales et permanentes. Le détail dépend d'un élément choisi dynamiquement par l'utilisateur ; il n'a pas de sens sans sélection préalable.
3. **Quand utiliser `router.replace()` plutôt que `router.back()` :** On utilise `router.replace()` lorsqu'il n'y a pas d'historique de navigation précédent (ex: ouverture directe via un lien profond / deep link, où `router.canGoBack()` est `false`) ou après une action où l'utilisateur ne doit pas revenir en arrière (ex: après déconnexion).

## 4. Captures d'écran

## 4. Captures d'écran

### Accueil
![Accueil](./captures/1-accueil.png.jpeg)

### Filtre (Ateliers disponibles)
![Filtre](./captures/2-filtre.png.jpeg)

### Détail valide (a1)
![Détail valide](./captures/3-detail.png.jpeg)

### Identifiant inconnu
![Identifiant inconnu](./captures/4-introuvable.png.jpeg)