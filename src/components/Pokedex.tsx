import React, { useEffect, useState } from 'react';
import { Pokemon, PokemonType } from '../types/Pokemon';
import { PokemonService } from '../services/PokemonService';
import { PokemonCard } from './PokemonCard';
import './Pokedex.css';

export const Pokedex: React.FC = () => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [filteredPokemons, setFilteredPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<PokemonType | 'TODOS'>('TODOS');
  const [sortBy, setSortBy] = useState<'number' | 'name'>('number');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'regions'>('info');

  const pokemonTypes = Object.values(PokemonType);

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const data = await PokemonService.getAllPokemon();
        setPokemons(data);
        setFilteredPokemons(data);
      } catch (err) {
        setError('Erro ao carregar os Pokémons.');
      } finally {
        setLoading(false);
      }
    };
    fetchPokemons();
  }, []);

  useEffect(() => {
    let filtered = [...pokemons];

    // Filtrar por busca (número ou nome)
    if (searchTerm) {
      filtered = filtered.filter(pokemon => 
        pokemon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pokemon.nationalNumber.toString().includes(searchTerm)
      );
    }

    // Filtrar por tipo
    if (selectedType !== 'TODOS') {
      filtered = filtered.filter(pokemon => 
        pokemon.types.includes(selectedType as PokemonType)
      );
    }

    // Ordenar
    filtered.sort((a, b) => {
      if (sortBy === 'number') {
        return a.nationalNumber - b.nationalNumber;
      } else {
        return a.name.localeCompare(b.name);
      }
    });

    setFilteredPokemons(filtered);
  }, [pokemons, searchTerm, selectedType, sortBy]);

  const handleSearch = () => {
    // A busca é automática através do useEffect
  };

  const handlePokemonClick = (pokemon: Pokemon) => {
    setSelectedPokemon(pokemon);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPokemon(null);
  };

  const getModalBackground = (pokemon: Pokemon) => {
    const colors = pokemon.types.map(type => PokemonService.getTypeColor(type));
    if (colors.length === 1) {
      return `linear-gradient(135deg, ${colors[0]}, ${colors[0]}88)`;
    } else {
      return `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`;
    }
  };

  return (
    <div className="pokedex">
      <div className="pokedex-header">
        <h1>🔴 Pokédex</h1>
        <p>Explore o mundo dos Pokemon!</p>
      </div>

      <div className="search-container">
        <div className="search-bar">
          <input
            type="text"
            className="search-input"
            placeholder="Ex: 25 (Pikachu)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="search-button" onClick={handleSearch}>
            Buscar
          </button>
        </div>

        <div className="filter-section">
          <h3>Filtrar por Tipo</h3>
          <div className="type-filters">
            <button
              className={`type-filter ${selectedType === 'TODOS' ? 'active' : ''}`}
              onClick={() => setSelectedType('TODOS')}
            >
              TODOS
            </button>
            {pokemonTypes.map(type => (
              <button
                key={type}
                className={`type-filter ${selectedType === type ? 'active' : ''}`}
                style={{ backgroundColor: PokemonService.getTypeColor(type) }}
                onClick={() => setSelectedType(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="results-header">
        <h2>Resultados ({filteredPokemons.length} Pokémon encontrados)</h2>
        <div className="controls">
          <div className="sort-controls">
            🔄 Ordenar:
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value as 'number' | 'name')}>
              <option value="number">Número Nacional</option>
              <option value="name">Nome</option>
            </select>
          </div>
          <div className="view-controls">
            <button
              className={`view-button ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              🔳 Grid
            </button>
            <button
              className={`view-button ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              📋 Lista
            </button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="loading">
          <p>Carregando Pokémons...</p>
        </div>
      )}

      {error && (
        <div className="error">
          <p style={{ color: 'red' }}>{error}</p>
        </div>
      )}

      <div className={`pokemon-container ${viewMode}`}>
        {viewMode === 'grid' ? (
          filteredPokemons.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon} onClick={handlePokemonClick} />
          ))
        ) : (
          <div className="pokemon-table">
            <div className="table-header">
              <div className="header-cell">Nº Nacional</div>
              <div className="header-cell">Imagem</div>
              <div className="header-cell">Nome</div>
              <div className="header-cell">Tipo 1</div>
              <div className="header-cell">Tipo 2</div>
            </div>
            <div className="table-body">
              {filteredPokemons.map((pokemon) => (
                <div key={pokemon.id} className="table-row" onClick={() => handlePokemonClick(pokemon)}>
                  <div className="table-cell number">
                    #{pokemon.nationalNumber.toString().padStart(3, '0')}
                  </div>
                  <div className="table-cell picture">
                    <img 
                      src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.nationalNumber}.png`}
                      alt={pokemon.name}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/pokemon-placeholder.png';
                      }}
                    />
                  </div>
                  <div className="table-cell name">{pokemon.name}</div>
                  <div className="table-cell type">
                    <span 
                      className="type-badge"
                      style={{ backgroundColor: PokemonService.getTypeColor(pokemon.types[0]) }}
                    >
                      {pokemon.types[0]}
                    </span>
                  </div>
                  <div className="table-cell type">
                    {pokemon.types[1] && (
                      <span 
                        className="type-badge"
                        style={{ backgroundColor: PokemonService.getTypeColor(pokemon.types[1]) }}
                      >
                        {pokemon.types[1]}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {!loading && filteredPokemons.length === 0 && (
        <div className="no-results">
          <p>Nenhum Pokémon encontrado com os filtros aplicados.</p>
        </div>
      )}

      {/* Modal de detalhes do Pokemon */}
      {isModalOpen && selectedPokemon && (
        <div className="modal-overlay" onClick={closeModal}>
          <div 
            className="modal-content" 
            onClick={(e) => e.stopPropagation()}
            style={{ background: getModalBackground(selectedPokemon) }}
          >
            <button className="modal-close" onClick={closeModal}>×</button>
            
            <div className="modal-header">
              <div className="pokemon-image-large">
                <div 
                  className="pokemon-image-circle"
                  style={{ 
                    background: selectedPokemon.types.length === 1 
                      ? PokemonService.getTypeColor(selectedPokemon.types[0])
                      : `linear-gradient(45deg, ${PokemonService.getTypeColor(selectedPokemon.types[0])}, ${PokemonService.getTypeColor(selectedPokemon.types[1])})`
                  }}
                >
                  <img 
                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${selectedPokemon.nationalNumber}.png`}
                    alt={selectedPokemon.name}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = '/pokemon-placeholder.png';
                    }}
                  />
                </div>
              </div>
              <div className="pokemon-info-header">
                <h2>#{selectedPokemon.nationalNumber.toString().padStart(3, '0')} - {selectedPokemon.name}</h2>
                <div className="pokemon-types-modal">
                  {selectedPokemon.types.map((type, index) => (
                    <span 
                      key={index} 
                      className="type-badge-modal"
                      style={{ backgroundColor: PokemonService.getTypeColor(type) }}
                    >
                      {type}
                    </span>
                  ))}
                </div>
                <p className="pokemon-region">📍 Região: {selectedPokemon.originRegion}</p>
              </div>
            </div>

            <div className="modal-body">
              <div className="modal-tabs">
                <button 
                  className={`tab-button ${activeTab === 'info' ? 'active' : ''}`}
                  onClick={() => setActiveTab('info')}
                >
                  📝 Informações Gerais
                </button>
                <button 
                  className={`tab-button ${activeTab === 'regions' ? 'active' : ''}`}
                  onClick={() => setActiveTab('regions')}
                >
                  🗺️ Regiões
                </button>
              </div>

              <div className="tab-content">
                {activeTab === 'info' && (
                  <div className="tab-panel">
                    <div className="pokemon-description-modal">
                      <h3>Descrição</h3>
                      <p>{selectedPokemon.description}</p>
                    </div>
                    
                    <div className="combat-effectiveness">
                      <div className="effectiveness-row">
                        <div className="effectiveness-category weakness">
                          <span className="category-icon">🔥</span>
                          <span className="category-label">Fraco contra:</span>
                          <div className="types-inline">
                            {Object.entries(selectedPokemon.weaknesses).map(([type, effectiveness]) => (
                              <span 
                                key={type}
                                className="type-pill weakness-pill"
                                style={{ backgroundColor: PokemonService.getTypeColor(type as any) }}
                                title={`${type}: ${effectiveness}`}
                              >
                                {type} <small>{effectiveness}</small>
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div className="effectiveness-category resistance">
                          <span className="category-icon">🛡️</span>
                          <span className="category-label">Resiste a:</span>
                          <div className="types-inline">
                            {Object.entries(selectedPokemon.resistances).map(([type, effectiveness]) => (
                              <span 
                                key={type}
                                className="type-pill resistance-pill"
                                style={{ backgroundColor: PokemonService.getTypeColor(type as any) }}
                                title={`${type}: ${effectiveness}`}
                              >
                                {type} <small>{effectiveness}</small>
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'regions' && (
                  <div className="tab-panel">
                    <div className="regional-entries">
                      <h3>📖 Entradas Regionais</h3>
                      <div className="entries-grid">
                        {selectedPokemon.regionalEntries.map((entry, index) => (
                          <div key={index} className="regional-entry">
                            <span className="region-name">{entry.region}</span>
                            <span className="region-number">#{entry.regionalNumber.toString().padStart(3, '0')}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};