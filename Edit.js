import React from 'react';
import { Alert } from 'react-native';
import { PokemonForm } from './Add';

export default function Edit({ navigation, route, setPokemon }) {
  const { pokemon } = route.params;

  const savePokemon = (details) => {
    setPokemon((current) => current.map((item) => (
      item.id === pokemon.id ? { ...item, ...details } : item
    )));
    navigation.goBack();
  };

  const confirmDelete = () => {
    Alert.alert(
      'Delete Pokémon?',
      'Remove ' + pokemon.name + ' (' + pokemon.card + '/165) from your list?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setPokemon((current) => current.filter((item) => item.id !== pokemon.id));
            navigation.goBack();
          },
        },
      ],
    );
  };

  return (
    <PokemonForm
      initialCard={pokemon}
      onSave={savePokemon}
      onDelete={confirmDelete}
    />
  );
}
