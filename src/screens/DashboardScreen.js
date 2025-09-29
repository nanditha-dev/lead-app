import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { MOCK_LEADS, distanceInKm } from '../utils/mockLeads';
import LeadCard from '../components/LeadCard';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';


export default function DashboardScreen() {
  const nav = useNavigation();
  const [leads, setLeads] = useState([]);
  const [filterScore, setFilterScore] = useState(0);
  const [sortBy, setSortBy] = useState('score');
  const userLoc = { lat: 12.96, lon: 77.59 };

  useEffect(() => {
    const withDistance = MOCK_LEADS.map(l => ({
      ...l,
      distance: distanceInKm(userLoc.lat, userLoc.lon, l.lat, l.lon),
    }));
    setLeads(withDistance);
  }, []);

  function sortedFiltered() {
    let arr = [...leads];
    if (filterScore) arr = arr.filter(a => a.score > filterScore);
    if (sortBy === 'score') arr.sort((a, b) => b.score - a.score);
    else arr.sort((a, b) => a.distance - b.distance);
    return arr;
  }

  const sortedLeads = sortedFiltered();
  const bestMatchId =
    sortedLeads.length > 0
      ? sortedLeads.reduce((maxId, lead, _, arr) =>
          lead.score === Math.max(...arr.map(l => l.score)) ? lead.id : maxId,
        null)
      : null;

  return (
    <SafeAreaView style={styles.container}>
    <View style={styles.headerRow}>
  <Text style={styles.title}>Dashboard</Text>
  <TouchableOpacity onPress={() => nav.navigate('Notification', { lead: MOCK_LEADS[0] })}>
    {/* <Icon name="bell" size={24} color="#2563eb" /> */}
    <FontAwesome name="bell" size={24} color="#2563eb" />

  </TouchableOpacity>
</View>


      <View style={styles.actionsRow}>
        <TouchableOpacity
          onPress={() => setSortBy('score')}
          style={[styles.actionBtn, sortBy === 'score' && styles.activeBtn]}
        >
          <Text>Sort: Score</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setSortBy('distance')}
          style={[styles.actionBtn, sortBy === 'distance' && styles.activeBtn]}
        >
          <Text>Sort: Distance</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setFilterScore(prev => (prev ? 0 : 70))}
          style={[styles.actionBtn, filterScore && styles.filterBtn]}
        >
          <Text>{filterScore ? 'Filter: >70%' : 'Filter: All'}</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={sortedLeads}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <LeadCard
            lead={item}
            distance={item.distance}
            highlight={item.id === bestMatchId}
            onPress={() => nav.navigate('LeadDetails', { lead: item })}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    marginHorizontal: 15,
    marginTop: 15,
    backgroundColor: '#f7f8fb',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  link: {
    color: '#2563eb',
  },
  actionsRow: {
    flexDirection: 'row',
    marginBottom: 12,
    marginTop: 20,
  },
  actionBtn: {
    padding: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginRight: 8,
  },
  activeBtn: {
    backgroundColor: '#e0e7ff',
  },
  filterBtn: {
    backgroundColor: '#ddf2d1',
  },
});
