import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Tag } from './data';

export interface TagListProps {
  tags: Tag[];
  selectedTagIds?: number[];
  onTagPress?: (tag: Tag) => void;
}

/**
 * Display a list of colored tags, optionally selectable.
 */
export function TagList({ tags, selectedTagIds = [], onTagPress }: TagListProps) {
  const sortedTags = [...tags.filter((tag) => tag.important), ...tags.filter((tag) => !tag.important)];

  return (
    <View style={styles.list}>
      {sortedTags.map((tag) => {
        const label = <Text style={styles.label}>{tag.title}</Text>;

        if (!onTagPress) {
          return (
            <View key={tag.id} style={[styles.tag, { backgroundColor: tag.color }]}>
              {label}
            </View>
          );
        }

        const selected = selectedTagIds.includes(tag.id);
        return (
          <Pressable
            key={tag.id}
            onPress={() => onTagPress(tag)}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            style={[styles.tag, { backgroundColor: tag.color }, !selected && styles.unselected, selected && styles.selected]}
          >
            {label}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  unselected: {
    opacity: 0.5,
  },
  selected: {
    borderColor: '#000',
  },
  label: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});
