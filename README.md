# Test technique BLG — React / React Native

Résoudre un maximum d'exercices et envoyer la solution sous 1h15 à recrutement@blgcloud.com. Un second rendu plus complet peut être envoyé dans les 24 heures à partir du premier accès au test.

## Consignes générales
- Exercices dans l'ordre souhaité.
- React Native si possible, sinon React (web), avec ou sans TypeScript (signatures TypeScript fournies à titre indicatif).
- Composants fonctionnels et hooks uniquement (pas de composants de classe).
- Réponse sous la forme de son choix (bac à sable en ligne ou fichier joint).
- Éviter les bibliothèques externes.

## Lancer le projet
```bash
npm install
npx expo start      # puis `i` pour lancer le simulateur iOS
npx tsc --noEmit    # vérification des types
```

## Structure
- `App.tsx` : écran de démo, une section par exercice.
- `src/exercise1/` : `data.ts` (types et données de l'énoncé), `TagList.tsx`, `EquipmentList.tsx`.
- `src/exercise2/SearchInput.tsx`
- `src/exercise3/setDataAtPath.ts`

## Exercice 1 — React : filtre par tags
Les équipements portent des tags, affichés sous forme de pastilles colorées. Données (`src/exercise1/data.ts`) :

```ts
export type Tag = {
  id: number;
  title: string;
  color: string;
  important: boolean;
};

export type Equipment = {
  id: number;
  label: string;
  tagIds: number[];
};

export const tags: Tag[] = [
  { id: 1, title: 'Électrique', color: '#f5b400', important: false },
  { id: 2, title: 'En panne', color: '#d93025', important: true },
  { id: 3, title: 'Location', color: '#1a73e8', important: false },
  { id: 4, title: 'Contrôle à prévoir', color: '#e8710a', important: true },
  { id: 5, title: 'Thermique', color: '#188038', important: false },
];

export const equipments: Equipment[] = [
  { id: 1, label: 'Perceuse à percussion', tagIds: [1] },
  { id: 2, label: 'Mini-pelle 1,5 T', tagIds: [3, 4, 5] },
  { id: 3, label: 'Groupe électrogène', tagIds: [2, 5] },
  { id: 4, label: 'Nacelle ciseaux', tagIds: [1, 3] },
  { id: 5, label: 'Meuleuse', tagIds: [1, 2] },
];
```

### a. `TagList`
Affiche une liste de tags :
- chaque tag est affiché avec son titre, sur un fond de sa couleur ;
- les tags importants sont affichés en premier ; sinon, l'ordre du tableau reçu est conservé ;
- si `onTagPress` est fourni, les tags sont cliquables et ceux dont l'id figure dans `selectedTagIds` se distinguent visuellement ; sinon, les tags ne sont pas cliquables.

```ts
interface TagListProps {
  tags: Tag[];
  selectedTagIds?: number[];
  onTagPress?: (tag: Tag) => void;
}
function TagList(props: TagListProps)
```

### b. `EquipmentList`
Utilise `TagList` pour lister et filtrer les équipements :
- un clic sur un tag le sélectionne, un second clic le désélectionne ;
- seuls les équipements portant tous les tags sélectionnés sont affichés ; sans tag sélectionné, tous les équipements sont affichés ;
- le nombre d'équipements affichés est indiqué au-dessus de la liste.

```ts
function EquipmentList({tags, equipments}: {tags: Tag[]; equipments: Equipment[]})
```

## Exercice 2 — React : champ de recherche
`SearchInput` affiche un champ texte et appelle `onSearch` lorsque l'utilisateur a fini de taper :
- la saisie est affichée immédiatement dans le champ ;
- `onSearch` est appelé `debounceTime` millisecondes (300 par défaut) après la dernière frappe ;
- si le champ est vidé, `onSearch('')` est appelé immédiatement ;
- si le parent fournit une nouvelle fonction `onSearch` entre deux rendus, c'est toujours la dernière version qui doit être appelée ;
- aucun appel ne doit avoir lieu après le démontage du composant.

```ts
interface SearchInputProps {
  onSearch: (text: string) => void;
  debounceTime?: number;
  placeholder?: string;
}
// Usage
<SearchInput placeholder="Rechercher un article" onSearch={(text) => setFilter(text)} />
```

## Exercice 3 — JavaScript : assignation dans un objet
Fonction qui ajoute une donnée (de n'importe quel type) à un objet, au chemin donné en paramètre (chaîne séparée par des points).

```js
function setDataAtPath(destObj, pathStr, data)

const obj = {
  age: 28,
  name: 'Richard',
  address: { street: 'rue de la Sous Préfecture', locality: 'Compiègne' }
};
setDataAtPath(obj, 'lastName', 'DUPONT');
setDataAtPath(obj, 'address.country', 'France');
setDataAtPath(obj, 'job.type', 'Software developer');
```

Résultat attendu :
```json
{
  "age": 28,
  "name": "Richard",
  "address": {
    "street": "rue de la Sous Préfecture",
    "locality": "Compiègne",
    "country": "France"
  },
  "lastName": "DUPONT",
  "job": { "type": "Software developer" }
}
```
