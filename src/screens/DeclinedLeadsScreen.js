import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function DeclinedLeadsScreen() {
  const [declined, setDeclined] = useState([]);

  useEffect(() => {
    const loadDeclinedLeads = async () => {
      try {
        const stored = await AsyncStorage.getItem('declinedLeads');
        const parsed = stored ? JSON.parse(stored) : [];
        setDeclined(parsed);
      } catch (error) {
        console.error('Failed to load declined leads:', error);
      }
    };

    loadDeclinedLeads();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Declined Leads</Text>
      {declined.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No declined leads yet.</Text>
        </View>
      ) : (
        <FlatList
          data={declined}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.location}>Location: {item.location || '—'}</Text>
              <Text style={styles.score}>Match Score: {item.score}%</Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f7f8fb' },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  empty: { padding: 20, alignItems: 'center' },
  emptyText: { color: '#6b7280' },
  card: {
    backgroundColor: '#fff',
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
    elevation: 2,
  },
  name: { fontSize: 16, fontWeight: '600' },
  location: { color: '#6b7280', marginTop: 4 },
  score: { marginTop: 4 },
});
