import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export default function LeadCard({ lead, onPress }) {
  const highlight = lead.score > 80;

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: highlight ? '#ddf2d1' : '#fff',
        borderRadius: 12,
        padding: 12,
        marginVertical: 6,
        elevation: 2,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View>
          <Text style={{ fontSize: 16, fontWeight: '600' }}>{lead.name}</Text>
          <Text style={{ color: '#6b7280', marginTop: 4 }}>
            {lead.location || '—'}
          </Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={{ fontWeight: '700', color: highlight ? '#065f46' : '#374151' }}>
            {lead.score}%
          </Text>
          {highlight && (
            <Text style={{ marginTop: 6, color: '#065f46' }}>Best Match</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}
