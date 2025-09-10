import React from 'react';
import { Pokemon } from '../types/Pokemon';
import { PokemonService } from '../services/PokemonService';
import './PokemonCard.css';

interface PokemonCardProps {
  pokemon: Pokemon;
  onClick?: (pokemon: Pokemon) => void;
}

export const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon, onClick }) => {
  const handleClick = () => {
    if (onClick) {
      onClick(pokemon);
    }
  };

  const formatPokemonNumber = (number: number): string => {
    return `#${number.toString().padStart(3, '0')}`;
  };

  const getCardBackground = (pokemon: Pokemon) => {
    const colors = pokemon.types.map(type => PokemonService.getTypeColor(type));
    if (colors.length === 1) {
      return `linear-gradient(135deg, ${colors[0]}, ${colors[0]}88)`;
    } else {
      return `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`;
    }
  };

  return (
    <div 
      className="pokemon-card" 
      onClick={handleClick}
      style={{ background: getCardBackground(pokemon) }}
    >
      <div className="pokemon-number">{formatPokemonNumber(pokemon.nationalNumber)}</div>
      <div className="pokemon-image">
        <img 
          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.nationalNumber}.png`}
          alt={pokemon.name}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = '/pokemon-placeholder.png';
          }}
        />
      </div>
      <div className="pokemon-name">{pokemon.name}</div>
      <div className="pokemon-types">
        {pokemon.types.map((type, index) => (
          <span 
            key={index} 
            className="pokemon-type"
            style={{ backgroundColor: PokemonService.getTypeColor(type) }}
          >
            {type}
          </span>
        ))}
      </div>
    </div>
  );
};
