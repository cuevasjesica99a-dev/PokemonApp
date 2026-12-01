const API_URL = 'https://pokeapi.co/api/v2/pokemon?limit=150';

export async function getPokemonList() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
  const json = await response.json();
  return json.results || [];
}

export async function getPokemonDetail(name) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`);
  if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
  return await response.json();
}