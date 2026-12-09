import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { equipments, tags } from './src/exercise1/data';
import { EquipmentList } from './src/exercise1/EquipmentList';
import { SearchInput } from './src/exercise2/SearchInput';
import { setDataAtPath } from './src/exercise3/setDataAtPath';

function buildExercise3Example() {
  const obj = {
    age: 28,
    name: 'Richard',
    address: { street: 'rue de la Sous Préfecture', locality: 'Compiègne' },
  };
  setDataAtPath(obj, 'lastName', 'DUPONT');
  setDataAtPath(obj, 'address.country', 'France');
  setDataAtPath(obj, 'job.type', 'Software developer');
  return obj;
}

function buildExercise3EdgeCases() {
  const obj: Record<string, unknown> = {
    name: 'Richard',
    address: null,
    list: [1, 2],
  };
  setDataAtPath(obj, 'address.country', 'France');
  setDataAtPath(obj, 'name.first', 'Richard');
  setDataAtPath(obj, 'a.b.c.d', 42);
  setDataAtPath(obj, 'list.1', 'deux');
  setDataAtPath(obj, 'meta', { tags: ['x'], active: false });
  setDataAtPath(obj, 'meta.active', true);
  setDataAtPath(obj, 'empty', null);
  setDataAtPath(obj, '', 'clé vide');
  setDataAtPath(obj, 'x..y', 'double point');
  return obj;
}

export default function App() {
  const [lastSearch, setLastSearch] = useState<string | null>(null);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Exercice 1 — Filtre par tags</Text>
      <EquipmentList tags={tags} equipments={equipments} />

      <Text style={styles.title}>Exercice 2 — Champ de recherche</Text>
      <SearchInput placeholder="Rechercher un article" onSearch={setLastSearch} />
      <Text>Dernière recherche : {lastSearch ? lastSearch : '—'}</Text>

      <Text style={styles.title}>Exercice 3 — setDataAtPath</Text>
      <Text style={styles.code}>{JSON.stringify(buildExercise3Example(), null, 2)}</Text>
      <Text style={styles.subtitle}>Cas limites</Text>
      <Text style={styles.code}>{JSON.stringify(buildExercise3EdgeCases(), null, 2)}</Text>

      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 64,
    paddingHorizontal: 16,
    paddingBottom: 32,
    gap: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
  },
  subtitle: {
    fontWeight: '600',
  },
  code: {
    fontFamily: 'Menlo',
    fontSize: 12,
  },
});
