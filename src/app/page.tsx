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