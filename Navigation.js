import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { datasource } from './Data';
import Home from './Home';
import Add from './Add';
import Edit from './Edit';

const Stack = createNativeStackNavigator();

export default function Navigation() {
  const [pokemon, setPokemon] = useState(datasource);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#1565C0' },
          headerTintColor: '#FFFFFF',
          headerTitleAlign: 'center',
          statusBarStyle: 'light',
        }}
      >
        <Stack.Screen name="Home" options={{ title: 'Pokémon Cards' }}>
          {(props) => <Home {...props} pokemon={pokemon} />}
        </Stack.Screen>
        <Stack.Screen name="Add" options={{ title: 'Add Pokémon' }}>
          {(props) => <Add {...props} setPokemon={setPokemon} />}
        </Stack.Screen>
        <Stack.Screen name="Edit" options={{ title: 'Edit Pokémon' }}>
          {(props) => <Edit {...props} setPokemon={setPokemon} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
