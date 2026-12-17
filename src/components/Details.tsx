'use client';

import { PokemonDetails } from '../api/pokeApi';
import styles from './Details.module.css';

interface DetailsProps {
  pokemon: PokemonDetails;
  onClose: () => void;
}

export default function Details({ pokemon, onClose }: DetailsProps) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Fermer">
          ×
        </button>

        <span className={styles.id}>#{pokemon.id.toString().padStart(3, '0')}</span>
        <img
          src={pokemon.image}
          alt={pokemon.name}
          className={styles.image}
        />
        <h2 className={styles.name}>{pokemon.name}</h2>

        <div className={styles.types}>
          {pokemon.types.map((type) => (
            <span key={type} className={styles.typeBadge}>
              {type}
            </span>
          ))}
        </div>

        <div className={styles.measurements}>
          <p><strong>Taille :</strong> {pokemon.height / 10} m</p>
          <p><strong>Poids :</strong> {pokemon.weight / 10} kg</p>
        </div>

        <h3 className={styles.statsTitle}>Statistiques</h3>
        <ul className={styles.statsList}>
          {pokemon.stats.map((stat) => (
            <li key={stat.name} className={styles.statItem}>
              <span className={styles.statName}>{stat.name}</span>
              <span className={styles.statValue}>{stat.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}