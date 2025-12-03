import axios from "axios";

export interface PokemonData {    
    name: string;
    url: string;
}

export interface ResponsePokemonData {
    results: PokemonData[];
}

export interface PokemonInterface {
    id: number;
    name: string;
    url: string;
    sprites: {
        front_default: string;
    };
}

export async function listPokemons(): Promise<ResponsePokemonData> {
    const pokeapi =`https://pokeapi.co/api/v2/pokemon?limit=151`;
    const response = axios.get<ResponsePokemonData>(pokeapi);
    return (await response).data;
}