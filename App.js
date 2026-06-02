import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons'; 
import { SafeAreaView } from 'react-native-safe-area-context';

// Import screen lo
import HomeScreen from './pages/HomeScreen';
import HistoryScreen from './pages/HistoryScreen';
import LocationScreen from './pages/LocationScreen'; 
import DetailScreen from './pages/DetailScreen'

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: "#005640", 
          headerShown: false, 
        }}
      >

        <Tab.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{
            tabBarLabel: "Beranda",
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="home" size={24} color={color} />
            ),
          }} 
        />

        <Tab.Screen 
          name="History" 
          component={HistoryScreen} 
          options={{
            tabBarLabel: "Riwayat",
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="history" size={24} color={color} />
            ),
          }} 
        />
        
        <Tab.Screen
          name="Location"
          component={LocationScreen}
          options={{
            tabBarLabel: "Lokasi",
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="location-on" size={24} color={color} />
            ),
          }}
        />
        
        <Tab.Screen
          name="DetailScreen"
          component={DetailScreen}
          options={{
            tabBarItemStyle: { display: 'none' }, 
            tabBarStyle: { display: 'none' }, 
          }}
        />
        
      </Tab.Navigator>
    </NavigationContainer>
  );
}