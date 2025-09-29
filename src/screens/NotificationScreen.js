import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function NotificationScreen({ route, navigation }) {
  const lead = route.params?.lead || { name: 'Unknown', location: 'Unknown', score: 0 };

  async function reject() {
    try {
      const existing = await AsyncStorage.getItem('declinedLeads');
      const declined = existing ? JSON.parse(existing) : [];
      declined.push(lead);
      await AsyncStorage.setItem('declinedLeads', JSON.stringify(declined));
      Alert.alert('Declined', `${lead.name} has been saved to Declined Leads.`);
    } catch (error) {
      console.error('Failed to save declined lead:', error);
    }
    navigation.goBack();
  }

  function accept() {
    navigation.replace('LeadDetails', { lead });
  }

  return (
    <SafeAreaView style={{ flex: 1, padding: 16, justifyContent: 'center', backgroundColor: '#fff' }}>
      <View style={{ backgroundColor: '#fff', padding: 20, borderRadius: 12, elevation: 4 }}>
        <Text style={{ fontSize: 22, fontWeight: '700' }}>{lead.name}</Text>
        <Text style={{ marginTop: 8 }}>Location: {lead.location || '—'}</Text>
        <Text style={{ marginTop: 8 }}>Match Score: {lead.score}%</Text>

        <View style={{ flexDirection: 'row', marginTop: 16, justifyContent: 'space-between' }}>
          <TouchableOpacity
            onPress={reject}
            style={{
              flex: 1,
              marginRight: 8,
              backgroundColor: '#ef4444',
              padding: 12,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: '#fff', textAlign: 'center' }}>Reject</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={accept}
            style={{
              flex: 1,
              marginLeft: 8,
              backgroundColor: '#10b981',
              padding: 12,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: '#fff', textAlign: 'center' }}>Accept</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
