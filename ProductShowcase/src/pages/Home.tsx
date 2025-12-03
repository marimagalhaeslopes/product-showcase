import React from 'react';

interface HomeProps {
    
}

interface ListPokemonInterface {
    name: string;
    url: string;
}

interface PokemonInterface {
    id: number;
    name: string;
    url: string;
    sprites: {
        front_default: string;
    };
}

const Home: React.FC<HomeProps> = () => {
     const [pokemon, setPokemon] = React.useState<ListPokemonInterface[]>([]);
    const [selectedPokemon, setSelectedPokemon] = React.useState<PokemonInterface | null>();
    
    React.useEffect(() => {
        fetch('https://pokeapi.co/api/v2/pokemon?limit=151')
            .then(response => response.json())
            .then(data => setPokemon(data.results))
            .catch(error => console.error('Error fetching Pokemon data:', error));
    }, []);
    
    function handleSelectPokemon(pokemon: ListPokemonInterface) {
        fetch(pokemon.url)
            .then(response => response.json())
            .then(data => setSelectedPokemon(data))
            .catch(error => console.error('Error fetching selected Pokemon data:', error));
    }

    return (
        <div>
            <h1>Pokedex</h1>

            Pokemons:
            {pokemon.map((pokemon) => (
                <button key={pokemon.name} onClick={() => handleSelectPokemon(pokemon)}>
                    {pokemon.name}
                </button>
            ))}
            <h2>Selected Pokemon: {selectedPokemon ? JSON.stringify(selectedPokemon) : "Nenhum pokemon encontrado"} </h2>

        </div>
    );
        };

export default Home;