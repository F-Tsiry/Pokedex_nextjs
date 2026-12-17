export interface Pokemon {
  id: number;
  name: string;
  image: string;
}

export interface PokemonDetails extends Pokemon {
  height: number;
  weight: number;
  types: string[];
  stats: {
    name: string;
    value: number;
  }[];
}

const LIST_API = 'https://pokeapi.co/api/v2/pokemon?limit=100&offset=0';

export const getPokemonList = async (): Promise<Pokemon[]> => {
  const response = await fetch(LIST_API);
  if (!response.ok) {
    throw new Error('Impossible de récupérer la liste des Pokémons');
  }

  const data = await response.json();

  const pokemonPromises = data.results.map(async (pokemon: { name: string; url: string }) => {
    const id = Number(pokemon.url.split('/').filter(Boolean).pop());

    return {
      id,
      name: pokemon.name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
    };
  });

  return Promise.all(pokemonPromises);
};

export const getPokemonDetails = async (id: number | string): Promise<PokemonDetails> => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!response.ok) {
    throw new Error(`Impossible de récupérer le Pokémon #${id}`);
  }

  const data = await response.json();

  return {
    id: data.id,
    name: data.name,
    image:
      data.sprites.other?.['official-artwork']?.front_default ||
      data.sprites.front_default,
    height: data.height,
    weight: data.weight,
    types: data.types.map((t: { type: { name: string } }) => t.type.name),
    stats: data.stats.map((s: { stat: { name: string }; base_stat: number }) => ({
      name: s.stat.name,
      value: s.base_stat,
    })),
  };
};