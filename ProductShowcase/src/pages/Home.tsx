import axios from 'axios';
import React from 'react';
import { listPokemons, type PokemonInterface, type PokemonData,  } from '../services/listPokemons';

interface HomeProps {

}

const Home: React.FC<HomeProps> = () => {
    const [pokemons, setPokemons] = React.useState<PokemonData[]>([]);
    const [selectedPokemon, setSelectedPokemon] = React.useState<PokemonInterface | null>();

    console.log(pokemons);

    
    React.useEffect(() => {
        listPokemons()
            .then(response => {
                setPokemons(response.results);
            })
            .catch(error => {
                console.error('Error fetching Pokemon list:', error);
            });
    }, []);

    function handleSelectPokemon(pokemon: PokemonData) {
        axios.get<PokemonInterface>(pokemon.url)
            .then(response => {
                setSelectedPokemon(response.data);
            })
            .catch(error => {
                console.error('Error fetching Pokemon details:', error);
            });
    }

    return (
        <div>
            <h1>Pokedex</h1>

            Pokemons:
            {pokemons.map((pokemon) => (
                <button key={pokemon.name} onClick={() => handleSelectPokemon(pokemon)}>
                    {pokemon.name}
                </button>
            ))}
            <h2>Selected Pokemon: {selectedPokemon? JSON.stringify(selectedPokemon) : "Nenhum pokemon encontrado"} </h2>

        </div>
    );
};

export default Home;