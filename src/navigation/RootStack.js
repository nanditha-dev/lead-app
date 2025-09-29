import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabs from './BottomTabs';
import NotificationScreen from '../screens/NotificationScreen';
import LeadDetailsScreen from '../screens/LeadDetailsScreen';

const Stack = createNativeStackNavigator();

export default function RootStack() {
return (
<Stack.Navigator>
<Stack.Screen name="Main" component={BottomTabs} options={{ headerShown: false }} />
<Stack.Group screenOptions={{ presentation: 'modal' }}>
<Stack.Screen name="Notification" component={NotificationScreen} options={{ title: 'Incoming Lead' }} />
</Stack.Group>
<Stack.Screen name="LeadDetails" component={LeadDetailsScreen} options={{ title: 'Lead Details' }} />
</Stack.Navigator>
);
}