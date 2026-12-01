import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function PokemonDetailScreen({ route }) {
  const { name } = route.params;
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDetail = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`);
      if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
      const json = await response.json();
      setPokemon(json);
    } catch (e) {
      setPokemon(null);
      setError(`No se pudo cargar: ${e.message}`);
    } finally {
      setLoading(false);
    }
  }, [name]);

  useEffect(() => {
    loadDetail();
  }, [loadDetail]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Cargando detalle...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Pressable style={styles.button} onPress={loadDetail}>
          <Text style={styles.buttonText}>REINTENTAR</Text>
        </Pressable>
      </View>
    );
  }

  if (!pokemon) {
    return (
      <View style={styles.center}>
        <Text>No hay detalle disponible.</Text>
      </View>
    );
  }

  const image =
    pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default;
  const types = pokemon.types.map((t) => t.type.name).join(', ');
  const title = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

  return (
    <View style={styles.center}>
      {image ? <Image source={{ uri: image }} style={styles.image} resizeMode="contain" /> : null}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.info}>Tipos: {types}</Text>
      <Text style={styles.info}>Altura: {pokemon.height / 10} m</Text>
      <Text style={styles.info}>Peso: {pokemon.weight / 10} kg</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f2f2f2', padding: 20 },
  image: { width: 240, height: 240, marginBottom: 14 },
  title: { fontSize: 25, fontWeight: 'bold', color: '#111', marginBottom: 6 },
  info: { fontSize: 16, color: '#111', marginBottom: 3 },
  error: { color: '#c62828', textAlign: 'center', marginBottom: 12 },
  button: { backgroundColor: '#2196f3', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 2 },
  buttonText: { color: 'white', fontWeight: 'bold' },
});