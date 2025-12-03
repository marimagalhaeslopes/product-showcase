import axios from "axios";

export interface PokemonInterface {
    id: number;
    name: string;
    url: string;
    sprites: {
        front_default: string;
    };
}

export interface GetPokemonInterface {
    name: string;
    url: string;
}

export async function listPokemons(selectedPokemon:GetPokemonInterface): Promise<PokemonInterface> {
    const pokeapi = `https://pokeapi.co/api/v2/pokemon/${selectedPokemon?.name}`;
    const response = axios.get<PokemonInterface>(pokeapi);
    return (await response).data;
}