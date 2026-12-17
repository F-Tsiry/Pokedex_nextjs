'use client';

import { useState } from 'react';
import { Pokemon, PokemonDetails, getPokemonDetails } from '../api/pokeApi';
import PokemonCard from './PokemonCard';
import Details from './Details';
import styles from './PokedexList.module.css';

interface PokedexListProps {
  pokemons: Pokemon[];
}

export default function PokedexList({ pokemons }: PokedexListProps) {
  const [search, setSearch] = useState('');
  const [selectedPokemon, setSelectedPokemon] = useState<PokemonDetails | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelectPokemon = async (id: number) => {
    setLoadingDetails(true);
    try {
      const details = await getPokemonDetails(id);
      setSelectedPokemon(details);
    } catch (error) {
      console.error('Erreur lors du chargement des détails :', error);
    } finally {
      setLoadingDetails(false);
    }
  };

  return (
    <>
      <input
        type="text"
        placeholder="Rechercher un Pokémon..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={styles.searchInput}
      />

      {loadingDetails && (
        <p className={styles.loadingText}>Chargement des détails...</p>
      )}

      <ul className={styles.grid}>
        {filteredPokemons.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            id={pokemon.id}
            name={pokemon.name}
            image={pokemon.image}
            onClick={() => handleSelectPokemon(pokemon.id)}
          />
        ))}
      </ul>

      {filteredPokemons.length === 0 && (
        <p className={styles.emptyText}>
          Aucun Pokémon trouvé pour « {search} ».
        </p>
      )}

      {selectedPokemon && (
        <Details
          pokemon={selectedPokemon}
          onClose={() => setSelectedPokemon(null)}
        />
      )}
    </>
  );
}