import React from 'react';
import { View, Text } from 'react-native';

interface Props {
  icon: string;
  title: string;
  subtitle: string;
}

export function EmptyState({ icon, title, subtitle }: Props) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 }}>
      <Text style={{ fontSize: 64, marginBottom: 16 }}>{icon}</Text>
      <Text style={{ color: '#fff', fontSize: 20, fontWeight: '700', marginBottom: 8, textAlign: 'center' }}>
        {title}
      </Text>
      <Text style={{ color: '#888', fontSize: 14, textAlign: 'center', lineHeight: 22 }}>
        {subtitle}
      </Text>
    </View>
  );
}
