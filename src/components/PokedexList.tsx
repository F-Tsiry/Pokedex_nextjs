'use client';

import { useState } from 'react';
import { Pokemon } from '../api/pokeApi';
import PokemonCard from './PokemonCard';
import styles from '../app/page.module.css';

interface PokedexListProps {
  pokemons: Pokemon[];
}

export default function PokedexList({ pokemons }: PokedexListProps) {
  const [search, setSearch] = useState('');
  
  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <input
        type="text"
        placeholder="Rechercher un Pokémon..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: '10px 15px',
          borderRadius: '8px',
          border: '1px solid #333',
          backgroundColor: '#1e1e1e',
          color: '#fff',
          width: '100%',
          maxWidth: '400px',
          marginTop: '15px',
          fontSize: '1rem',
        }}
      />

      <ul className={styles.grid}>
        {filteredPokemons.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            id={pokemon.id}
            name={pokemon.name}
            image={pokemon.image}
          />
        ))}
      </ul>

      {filteredPokemons.length === 0 && (
        <p style={{ marginTop: '20px', color: '#aaa' }}>
          Aucun Pokémon trouvé pour « {search} ».
        </p>
      )}
    </>
  );
}