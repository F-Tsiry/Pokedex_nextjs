import { getPokemonList } from '../api/pokeApi';
import PokedexList from '../components/PokedexList';
import styles from './page.module.css';

export default async function Home() {
  const pokemons = await getPokemonList();

  return (
    <main className={styles.main}>
      <h1>Pokedex</h1>
      <p>Les 100 premiers Pokémons, directement depuis PokéAPI.</p>
      <PokedexList pokemons={pokemons} />
    </main>
  );
}