import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { findNearestLead, MOCK_LEADS } from '../utils/mockLeads';

export default function MapScreen() {
  const [region, setRegion] = useState({
    latitude: 12.96,
    longitude: 77.59,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });
  const [user, setUser] = useState({ latitude: 12.96, longitude: 77.59 });
  const [nearest, setNearest] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    console.log('[MapScreen] Mounted');
    startMockLocationUpdates();

    return () => {
      console.log('[MapScreen] Unmounted — stopping location updates');
      stopLocationUpdates();
    };
  }, []);

  function startMockLocationUpdates() {
    const mockLocations = [
      { latitude: 12.96, longitude: 77.59 },
      { latitude: 12.97, longitude: 77.60 },
      { latitude: 12.95, longitude: 77.58 },
    ];

    let index = 0;

    const updateLocation = () => {
      const loc = mockLocations[index % mockLocations.length];
      console.log('[Mock Location] Updating to:', loc);
      setUser(loc);
      setRegion(r => ({ ...r, ...loc }));
      const nearestLead = findNearestLead(loc.latitude, loc.longitude);
      console.log('[Nearest Lead]', nearestLead);
      setNearest(nearestLead);
      index++;
    };

    updateLocation(); // initial
    timerRef.current = setInterval(updateLocation, 120000); // every 2 minutes
  }

  function stopLocationUpdates() {
    if (timerRef.current) clearInterval(timerRef.current);
  }

  return (
    <SafeAreaView style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        region={region}
      >
        <Marker coordinate={user} title="You" pinColor="blue" />
        {MOCK_LEADS.map(l => (
          <Marker
            key={l.id}
            coordinate={{ latitude: l.lat, longitude: l.lon }}
            title={l.name}
            description={`Score ${l.score}%`}
          />
        ))}
      </MapView>

      {nearest && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Nearest: {nearest.lead.name} ({nearest.lead.score}%)
          </Text>
          <Text>Distance: {nearest.distance.toFixed(2)} km</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  card: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    marginTop:20
  },
  cardTitle: {
    fontWeight: '700',
    marginBottom: 4,
  },
});
