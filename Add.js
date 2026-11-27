import React, { useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { pokemonTypes } from './Data';

const emptyCard = {
  name: '',
  card: '',
  type: pokemonTypes[0].title,
};

// Edit uses the same form and supplies the selected card as its starting values.
export function PokemonForm({ initialCard = emptyCard, onSave, onDelete }) {
  const [name, setName] = useState(initialCard.name);
  const [card, setCard] = useState(initialCard.card);
  const [type, setType] = useState(initialCard.type);

  const submit = () => {
    const cleanName = name.trim();
    const cleanCard = card.trim();
    const cardNumber = Number(cleanCard);

    if (!cleanName || !/^\d{1,3}$/.test(cleanCard) || cardNumber < 1 || cardNumber > 207) {
      Alert.alert('Check card details', 'Enter a Pokémon name and a 151 card number from 1 to 207.');
      return;
    }

    onSave({
      name: cleanName,
      card: String(cardNumber),
      type,
    });
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
      <View style={styles.form}>
        <Text style={styles.label}>Pokémon name</Text>
        <TextInput
          style={styles.input}
          accessibilityLabel="Pokémon name"
          value={name}
          onChangeText={setName}
          placeholder="e.g. Vulpix"
          placeholderTextColor="#52657A"
          autoCorrect={false}
        />

        <Text style={styles.label}>Card number</Text>
        <TextInput
          style={styles.input}
          accessibilityLabel="Card number"
          value={card}
          onChangeText={setCard}
          placeholder="e.g. 37"
          placeholderTextColor="#52657A"
          keyboardType="number-pad"
          maxLength={3}
        />
        <Text style={styles.hint}>Enter the number before /165 on the card.</Text>

        <Text style={styles.label}>Type</Text>
        <View style={styles.pickerBox}>
          <Picker
            accessibilityLabel="Pokémon type"
            selectedValue={type}
            onValueChange={setType}
            style={styles.picker}
            dropdownIconColor="#1D3046"
          >
            {pokemonTypes.map((option) => (
              <Picker.Item key={option.title} label={option.title} value={option.title} />
            ))}
          </Picker>
        </View>

        <View style={styles.actions}>
          <View style={styles.action}>
            <Button
              title={onDelete ? 'Save' : 'Add Pokémon'}
              color="#1565C0"
              onPress={submit}
            />
          </View>
          {onDelete && (
            <View style={styles.action}>
              <Button title="Delete" color="#B3261E" onPress={onDelete} />
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

export default function Add({ navigation, setPokemon }) {
  const addPokemon = (details) => {
    setPokemon((current) => {
      const nextId = Math.max(0, ...current.map((item) => item.id)) + 1;
      return [{ id: nextId, ...details }, ...current];
    });
    navigation.goBack();
  };

  return <PokemonForm onSave={addPokemon} />;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E3F2FD',
  },
  content: {
    padding: 16,
    paddingBottom: 36,
  },
  form: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
  },
  label: {
    color: '#1D3046',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#AFC4D8',
    borderRadius: 8,
    color: '#1D3046',
    backgroundColor: '#F7FBFF',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 14,
  },
  hint: {
    color: '#52657A',
    fontSize: 13,
    marginTop: -8,
    marginBottom: 14,
  },
  pickerBox: {
    borderWidth: 1,
    borderColor: '#AFC4D8',
    borderRadius: 8,
    backgroundColor: '#F7FBFF',
    overflow: 'hidden',
    marginBottom: 18,
  },
  picker: {
    color: '#1D3046',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  action: {
    flex: 1,
  },
});
