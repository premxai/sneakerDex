import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';

interface Props {
  onSearch: (query: string) => void;
  loading?: boolean;
}

export function SearchBar({ onSearch, loading }: Props) {
  const [query, setQuery] = useState('');

  return (
    <View style={{ flexDirection: 'row', gap: 10, padding: 16 }}>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="e.g. Air Jordan 1 Chicago"
        placeholderTextColor="#555"
        style={{
          flex: 1,
          backgroundColor: '#1a1a1a',
          borderWidth: 1,
          borderColor: '#333',
          borderRadius: 12,
          paddingHorizontal: 16,
          paddingVertical: 12,
          color: '#fff',
          fontSize: 15,
        }}
        returnKeyType="search"
        onSubmitEditing={() => query.trim() && onSearch(query.trim())}
      />
      <TouchableOpacity
        onPress={() => query.trim() && onSearch(query.trim())}
        disabled={!query.trim() || loading}
        style={{
          backgroundColor: '#4361ee',
          borderRadius: 12,
          paddingHorizontal: 16,
          justifyContent: 'center',
          opacity: !query.trim() || loading ? 0.5 : 1,
        }}
      >
        <Text style={{ color: '#fff', fontWeight: '700', fontSize: 15 }}>
          {loading ? '...' : 'Search'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
