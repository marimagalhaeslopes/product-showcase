import React from 'react';

interface DetailsPokemonProps {
    
}

export const DetailsPokemon: React.FC<DetailsPokemonProps> = () => {
    return (
        <div>
            <h1>Details Pokemon</h1>
            <div>
                Detalhes do Pokémon selecionado serão exibidos aqui.
            </div>
        </div>
    );
};
