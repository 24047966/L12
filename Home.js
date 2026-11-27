import React, { useState } from 'react';
import {
  Button,
  Image,
  SectionList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { pokemonTypes } from './Data';

function CardImage({ card }) {
  const [loadFailed, setLoadFailed] = useState(false);
  const imageUrl = 'https://images.pokemontcg.io/sv3pt5/' + card + '_hires.png';

  if (loadFailed) {
    return (
      <View style={[styles.cardImage, styles.missingImage]}>
        <Text style={styles.cardNumber}>Image unavailable</Text>
      </View>
    );
  }

  return (
    <Image
      source={{ uri: imageUrl }}
      style={styles.cardImage}
      resizeMode="contain"
      onError={() => setLoadFailed(true)}
    />
  );
}

export default function Home({ navigation, pokemon }) {
  const sections = pokemonTypes.map((type) => ({
    ...type,
    key: type.title,
    data: pokemon.filter((item) => item.type === type.title),
  })).filter((section) => section.data.length > 0);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.row}
      accessibilityRole="button"
      accessibilityLabel={item.name + ', card ' + item.card}
      accessibilityHint="Opens the Edit Pokémon screen"
      onPress={() => navigation.navigate('Edit', { pokemon: item })}
    >
      <View style={styles.nameColumn}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.cardNumber}>{item.card}/165</Text>
      </View>
      <CardImage key={item.card} card={item.card} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.screen}>
      <Button
        title="Add Pokémon"
        color="#1565C0"
        onPress={() => navigation.navigate('Add')}
      />
      <SectionList
        style={styles.list}
        contentContainerStyle={styles.listContent}
        sections={sections}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section }) => (
          <Text
            style={[styles.sectionHeader, { backgroundColor: section.bgColor }]}
            accessibilityRole="header"
          >
            {section.icon} {section.title}
          </Text>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No cards yet. Tap Add Pokémon to add one.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E3F2FD',
    paddingTop: 14,
    paddingHorizontal: 16,
  },
  list: {
    flex: 1,
    marginTop: 8,
  },
  listContent: {
    paddingBottom: 28,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1D3046',
    textAlign: 'center',
    borderRadius: 10,
    paddingVertical: 8,
    marginTop: 8,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  nameColumn: {
    flex: 1,
    alignItems: 'center',
    paddingRight: 12,
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1D3046',
    textAlign: 'center',
  },
  cardNumber: {
    fontSize: 14,
    color: '#52657A',
    marginTop: 4,
    textAlign: 'center',
  },
  cardImage: {
    width: '46%',
    height: 168,
  },
  missingImage: {
    backgroundColor: '#F2F7FC',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  empty: {
    color: '#52657A',
    textAlign: 'center',
    marginTop: 24,
  },
});
