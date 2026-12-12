/*
'use client';

import { useState, useEffect } from 'react';
import PokemonCard from '../components/PokemonCard';
import { getPokemonList, Pokemon } from '../api/pokeApi';
import styles from './page.module.css';

export default function Home() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getPokemonList()
      .then((data) => {
        setPokemons(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Erreur inconnue');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 className={styles.status}>Chargement des Pokémons...</h2>;
  }

  if (error) {
    return <h2 className={styles.error}>Erreur : {error}</h2>;
  }

  return (
    <main className={styles.main}>
      <h1>Pokedex</h1>
      <p>Les 100 premiers Pokémons, directement depuis PokéAPI.</p>
      <ul className={styles.grid}>
        {pokemons.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            id={pokemon.id}
            name={pokemon.name}
            image={pokemon.image}
          />
        ))}
      </ul>
    </main>
  );
}
*/

//serveur component:

import PokemonCard from '../components/PokemonCard';
import { getPokemonList, Pokemon } from '../api/pokeApi';
import styles from './page.module.css';

export default async function Home() {
  const pokemons = await getPokemonList();

  return (
    <main className={styles.main}>
      <h1>Pokedex</h1>
      <p>Les 100 premiers Pokémons, directement depuis PokéAPI.</p>

      <ul className={styles.grid}>        
        {pokemons.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
           id={pokemon.id}
            name={pokemon.name}
            image={pokemon.image}
          />
        ))}
      </ul>
    </main>
  );
}