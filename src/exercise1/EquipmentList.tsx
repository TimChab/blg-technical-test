import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { Equipment, Tag } from './data';
import { TagList } from './TagList';

/**
 * Filter the equipments by tags.
 */
export function EquipmentList({ tags, equipments }: { tags: Tag[]; equipments: Equipment[] }) {
  const [selectedTagIds, setSelectedTagIds] = useState<number[]>([]);

  const toggleTag = (tag: Tag) =>
    setSelectedTagIds((ids) => (ids.includes(tag.id) ? ids.filter((id) => id !== tag.id) : [...ids, tag.id]));

  const visibleEquipments = equipments.filter((equipment) =>
    selectedTagIds.every((id) => equipment.tagIds.includes(id)),
  );

  return (
    <View style={styles.container}>
      <View style={styles.filters}>
        <Text style={styles.filtersTitle}>Filtrer par tags</Text>
        <TagList tags={tags} selectedTagIds={selectedTagIds} onTagPress={toggleTag} />
      </View>

      <Text style={styles.count}>
        {visibleEquipments.length} équipement{visibleEquipments.length > 1 ? 's' : ''}
      </Text>
      {visibleEquipments.map((equipment) => (
        <View key={equipment.id} style={styles.item}>
          <Text style={styles.label}>{equipment.label}</Text>
          <TagList tags={tags.filter((tag) => equipment.tagIds.includes(tag.id))} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  filters: {
    gap: 6,
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#f2f2f2',
  },
  filtersTitle: {
    fontSize: 12,
    color: '#666',
  },
  count: {
    marginTop: 4,
    color: '#666',
  },
  item: {
    gap: 6,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
  },
  label: {
    fontSize: 17,
    fontWeight: '600',
  },
});
