import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashboardScreen from '../screens/DashboardScreen';
import MapScreen from '../screens/MapScreen';
import DeclinedLeadsScreen from '../screens/DeclinedLeadsScreen';
import ChatScreen from '../screens/ChatScreen';
import OCRScreen from '../screens/OCRScreen';
import Icon from 'react-native-vector-icons/Feather';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName;

          switch (route.name) {
            case 'Dashboard':
              iconName = 'grid';
              break;
            case 'Map':
              iconName = 'map';
              break;
            case 'Declined':
              iconName = 'x-circle';
              break;
            case 'Chat':
              iconName = 'message-square';
              break;
            case 'OCR':
              iconName = 'camera';
              break;
            default:
              iconName = 'circle';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="Declined" component={DeclinedLeadsScreen} />
      <Tab.Screen name="Chat" component={ChatScreen} />
      <Tab.Screen name="OCR" component={OCRScreen} />
    </Tab.Navigator>
  );
}
