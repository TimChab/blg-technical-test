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
