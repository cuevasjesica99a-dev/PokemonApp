import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import PokemonCard from '../components/PokemonCard';

// Para probar la pantalla de error, cambiar temporalmente a:
// const API_URL = 'https://pokeapi.co/api/v2/pokemon/invalid-url';
const API_URL = 'https://pokeapi.co/api/v2/pokemon?limit=150';

function getPokemonId(url) {
  return url.split('/').filter(Boolean).pop();
}

export default function PokemonListScreen({ navigation }) {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPokemon = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
      const json = await response.json();
      setPokemon(json.results || []);
    } catch (e) {
      setPokemon([]);
      setError(`No se pudo cargar: ${e.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPokemon();
  }, [loadPokemon]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Cargando Pokémon...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Pressable style={styles.button} onPress={loadPokemon}>
          <Text style={styles.buttonText}>REINTENTAR</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      data={pokemon}
      keyExtractor={(item) => item.name}
      ListEmptyComponent={<Text style={styles.empty}>No hay Pokémon para mostrar.</Text>}
      renderItem={({ item }) => {
        const id = getPokemonId(item.url);
        const base = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';
        return (
          <PokemonCard
            name={item.name}
            spriteUrl={`${base}/${id}.png`}
            onPress={() => navigation.navigate('PokemonDetail', { name: item.name })}
          />
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f2f2f2', padding: 20 },
  error: { color: '#c62828', textAlign: 'center', marginBottom: 12 },
  button: { backgroundColor: '#2196f3', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 2 },
  buttonText: { color: 'white', fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 35, color: '#555' },
});