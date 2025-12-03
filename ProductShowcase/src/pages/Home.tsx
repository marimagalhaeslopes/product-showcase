import axios from 'axios';
import React from 'react';
import { listPokemons, type PokemonInterface } from '../services/listPokemons';
import { useNavigate } from 'react-router';


interface HomeProps {

}

const Home: React.FC<HomeProps> = () => {
    const [pokemons, setPokemons] = React.useState<PokemonInterface[]>([]);
    let navigate = useNavigate();

    React.useEffect(() => {
        listPokemons()
            .then(async response => {
                const list = response.results.map(async pokemon => {
                    const resp = await axios.get<PokemonInterface>(pokemon.url);
                    return resp.data;
                });
                const results = await Promise.all(list);
                setPokemons(results);
            })
            .catch(error => {
                console.error('Error fetching Pokemon list:', error);
            });
    }, []);

    return (
        <div>
            <h1>Pokedex</h1>

            <div className="container-cards">
                {pokemons.map((pokemon) => (
                    <div className='card-pokemon' onClick={()=> { 
                        navigate("/details");
                    }}>
                        <h3>{pokemon.name}</h3>
                        <img src={pokemon.sprites.front_default} alt={pokemon.name} />
                    </div>
                ))}
            </div>

        </div>
    );
};

export default Home;