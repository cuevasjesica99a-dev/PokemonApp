import { API_BASE_URL, POKEMON_LIST_LIMIT } from '../constants/api';

export async function getPokemonList() {
  const response = await fetch(`${API_BASE_URL}/pokemon?limit=${POKEMON_LIST_LIMIT}`);
  if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
  const json = await response.json();
  return json.results || [];
}

export async function getPokemonDetail(name) {
  const response = await fetch(`${API_BASE_URL}/pokemon/${encodeURIComponent(name)}`);
  if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
  return await response.json();
}