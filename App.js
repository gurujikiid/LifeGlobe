import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; 

// Import BOTH providers
import { LifeProvider } from './context/LifeContext';
import { ListProvider } from './context/ListContext'; // NEW IMPORT

import HomeScreen from './screens/HomeScreen';
import MonthScreen from './screens/MonthScreen';
import LifeScreen from './screens/LifeScreen';
import ProfileScreen from './screens/ProfileScreen';
import ListsScreen from './screens/ListsScreen'; 
import FinanceScreen from './screens/FinanceScreen'; // YAHAN IMPORT KAREIN

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <LifeProvider>
      <ListProvider> {/* Added ListProvider here */}
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={({ route }) => ({
              headerShown: false, 
              tabBarIcon: ({ focused, color, size }) => {
                let iconName;
                if (route.name === 'Weekends') {
                  iconName = focused ? 'albums' : 'albums-outline';
                } else if (route.name === 'Months') {
                  iconName = focused ? 'grid' : 'grid-outline';
                } else if (route.name === 'Life') {
                  iconName = focused ? 'map' : 'map-outline';
                } else if (route.name === 'Lists') {
                  iconName = focused ? 'list' : 'list-outline'; 
                } else if (route.name === 'Profile') {
                  iconName = focused ? 'person' : 'person-outline';
                }
                else if (route.name === 'Finance') {iconName = focused ? 'wallet' : 'wallet-outline'; }// FINANCE TAB ICON
                return <Ionicons name={iconName} size={size} color={color} />;
              },
              tabBarActiveTintColor: '#007AFF', 
              tabBarInactiveTintColor: '#8E8E93', 
              tabBarStyle: {
                paddingBottom: 15, 
                paddingTop: 8,
                height: 68,        
                backgroundColor: '#ffffff',
                borderTopWidth: 1,
                borderTopColor: '#E5E5EA',
              },
              tabBarLabelStyle: {
                fontSize: 11,
                fontWeight: '600',
              }
            })}
          >
            <Tab.Screen name="Lists" component={ListsScreen} />
            <Tab.Screen name="Weekends" component={HomeScreen} />
            <Tab.Screen name="Months" component={MonthScreen} />
            <Tab.Screen name="Life" component={LifeScreen} />
            <Tab.Screen name="Finance" component={FinanceScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
          </Tab.Navigator>
        </NavigationContainer>
      </ListProvider>
    </LifeProvider>
  );
}