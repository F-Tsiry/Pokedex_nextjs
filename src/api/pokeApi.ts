export interface Pokemon {
  id: number;
  name: string;
  image: string;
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