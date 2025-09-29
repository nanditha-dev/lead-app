import React, { useState } from "react";
import { View, Text, Button } from "react-native";
import leads from "../data/leads";

export default function LocationScreen() {
  const [nearest, setNearest] = useState(null);

  function findNearest() {
    // MOCK: choose random lead. Replace with geolocation + geolib.getDistance.
    const nearestLead = leads[Math.floor(Math.random() * leads.length)];
    setNearest(nearestLead);
  }

  return (
    <View style={{ flex: 1, justifyContent:"center", alignItems:"center" }}>
      <Button title="Find Nearest Lead" onPress={findNearest}/>
      {nearest && (
        <>
          <Text>Nearest: {nearest.name}</Text>
          <Text>Location: {nearest.location}</Text>
        </>
      )}
    </View>
  );
}