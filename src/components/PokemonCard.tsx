'use client';

import styles from './PokemonCard.module.css';

interface PokemonCardProps {
  id: number;
  name: string;
  image: string;
}

export default function PokemonCard({ id, name, image }: PokemonCardProps) {
  return (
    <li className={styles.card}>
      <span className={styles.cardId}>#{id.toString().padStart(3, '0')}</span>
      <img
        src={image}
        alt={name}
        className={styles.cardImage}
        loading="lazy"
      />
      <h3 className={styles.cardName}>{name}</h3>
    </li>
  );
}