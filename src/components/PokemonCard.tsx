interface Pokemon {
    name: string;
    imgSrc?: string;
}

function PokemonCard({ pokemon }: { pokemon: Pokemon }) {
    return (
        <div>
            <h2>{pokemon.name}</h2>
            {pokemon.imgSrc && <img src={pokemon.imgSrc} />}
        </div>
    );
}

export default PokemonCard;