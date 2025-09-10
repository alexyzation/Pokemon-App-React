import { Pokemon, PokemonType } from '../types/Pokemon';

const API_BASE_URL = 'http://localhost:8080/api';

export class PokemonService {
  static async getPokemonByNumber(number: number): Promise<Pokemon> {
    try {
      const response = await fetch(`${API_BASE_URL}/pokemon/${number}`);
      if (!response.ok) {
        throw new Error(`Erro ao buscar Pokémon #${number}: ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Erro ao buscar Pokémon:', error);
      throw error;
    }
  }

  static async getPokemonByType(type: PokemonType): Promise<Pokemon[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/pokemon/type/${type}`);
      if (!response.ok) {
        throw new Error(`Erro ao buscar Pokémon do tipo ${type}: ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Erro ao buscar Pokémon por tipo:', error);
      throw error;
    }
  }

  static async getAllPokemon(): Promise<Pokemon[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/pokemon`);
      if (!response.ok) {
        throw new Error(`Erro ao buscar todos os Pokémon: ${response.statusText}`);
      }
      const allPokemon = await response.json();
      
      // Ordena por número nacional da Pokédex para melhor organização
      return allPokemon.sort((a: Pokemon, b: Pokemon) => a.nationalNumber - b.nationalNumber);
    } catch (error) {
      console.error('Erro ao buscar todos os Pokémon:', error);
      throw error;
    }
  }

  static getTypeColor(type: PokemonType): string {
    const typeColors: Record<PokemonType, string> = {
      [PokemonType.NORMAL]: '#A8A878',
      [PokemonType.FIRE]: '#F08030',
      [PokemonType.WATER]: '#6890F0',
      [PokemonType.ELECTRIC]: '#F8D030',
      [PokemonType.GRASS]: '#78C850',
      [PokemonType.ICE]: '#98D8D8',
      [PokemonType.FIGHTING]: '#C03028',
      [PokemonType.POISON]: '#A040A0',
      [PokemonType.GROUND]: '#E0C068',
      [PokemonType.FLYING]: '#A890F0',
      [PokemonType.PSYCHIC]: '#F85888',
      [PokemonType.BUG]: '#A8B820',
      [PokemonType.ROCK]: '#B8A038',
      [PokemonType.GHOST]: '#705898',
      [PokemonType.DRAGON]: '#7038F8',
      [PokemonType.DARK]: '#705848',
      [PokemonType.STEEL]: '#B8B8D0',
      [PokemonType.FAIRY]: '#EE99AC'
    };
    return typeColors[type] || '#68A090';
  }
}
