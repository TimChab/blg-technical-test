import { useEffect, useRef, useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';

export interface SearchInputProps {
  onSearch: (text: string) => void;
  debounceTime?: number;
  placeholder?: string;
}

/**
 * Text input calling onSearch once the user stopped typing.
 */
export function SearchInput({ onSearch, debounceTime = 300, placeholder }: SearchInputProps) {
  const [value, setValue] = useState('');
  const onSearchRef = useRef(onSearch);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    onSearchRef.current = onSearch;
  });

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const handleChangeText = (text: string) => {
    setValue(text);
    clearTimeout(timeoutRef.current);

    if (text === '') {
      onSearchRef.current('');
      return;
    }

    timeoutRef.current = setTimeout(() => onSearchRef.current(text), debounceTime);
  };

  return <TextInput style={styles.input} value={value} onChangeText={handleChangeText} placeholder={placeholder} />;
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
});
