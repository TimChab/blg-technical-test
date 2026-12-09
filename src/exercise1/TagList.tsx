import type { Tag } from './data';

export interface TagListProps {
  tags: Tag[];
  selectedTagIds?: number[];
  onTagPress?: (tag: Tag) => void;
}

/**
 * Display a list of colored tags, optionally selectable.
 */
export function TagList(props: TagListProps) {
  // Your code here
  return null;
}
