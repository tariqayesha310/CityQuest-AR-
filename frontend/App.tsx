import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import MapScreen from './screens/MapScreen';
import ClueModal from './screens/ClueModal';
import ARScreen from './screens/ARScreen';
import EventCreator from './screens/EventCreator';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Map">
        <Stack.Screen name="Map" component={MapScreen} />
        <Stack.Screen name="Clue" component={ClueModal} />
        <Stack.Screen name="AR" component={ARScreen} />
        <Stack.Screen name="EventCreator" component={EventCreator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
