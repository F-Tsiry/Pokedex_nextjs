'use client';

import styles from './PokemonCard.module.css';

interface PokemonCardProps {
  id: number;
  name: string;
  image: string;
  onClick: () => void;
}

export default function PokemonCard({ id, name, image, onClick }: PokemonCardProps) {
  return (
    <li className={styles.card} onClick={onClick}>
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