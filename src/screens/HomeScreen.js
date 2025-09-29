import React from "react";
import { View, Button, StyleSheet, ScrollView } from "react-native";
import Icon from 'react-native-vector-icons/Feather';

export default function HomeScreen({ navigation }) {
  const menuItems = [
    { name: "OCR", label: "OCR Capture", icon: "camera" },
    { name: "Chat", label: "Chat Interface", icon: "message-circle" },
    { name: "Notification", label: "Notification Flow", icon: "bell" },
    { name: "DeclinedLeads", label: "Declined Leads", icon: "x-circle" },
    { name: "Location", label: "Location + Map", icon: "map-pin" },
    { name: "Dashboard", label: "Dashboard", icon: "grid" },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {menuItems.map((item) => (
        <TouchableOpacity
          key={item.name}
          style={styles.card}
          onPress={() => navigation.navigate(item.name)}
        >
          <Icon name={item.icon} size={32} color="#2563eb" />
          <Text style={styles.label}>{item.label}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
    padding: 16,
  },
  card: {
    width: "40%",
    height: 120,
    marginVertical: 10,
    backgroundColor: "#fff",
    borderRadius: 12,
    elevation: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
  },
});
