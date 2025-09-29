import React from 'react';
import { SafeAreaView, Text, View } from 'react-native';

export default function LeadDetailsScreen({ route }) {
  const lead = route.params?.lead;
  if (!lead) return null;
  return (
    <SafeAreaView style={{ flex:1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: '700' }}>{lead.name}</Text>
      <View style={{ marginTop: 12, backgroundColor:'#fff', padding:12, borderRadius:8 }}>
        <Text>ID: {lead.id || '—'}</Text>
        <Text>Score: {lead.score}%</Text>
        <Text>Location: {lead.lat}, {lead.lon}</Text>
      </View>
    </SafeAreaView>
  );
}