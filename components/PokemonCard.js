import React from 'react';
import { Pressable, Image, Text, StyleSheet } from 'react-native';

export default function PokemonCard({ name, spriteUrl, onPress }) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Image style={styles.sprite} source={{ uri: spriteUrl }} />
      <Text style={styles.name}>{name.charAt(0).toUpperCase() + name.slice(1)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eeeeee',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
  },
  sprite: { width: 44, height: 44, marginRight: 18 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#111' },
});