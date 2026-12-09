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
  code: {
    fontFamily: 'Menlo',
    fontSize: 12,
  },
});
