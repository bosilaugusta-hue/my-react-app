type Pokemon = {
    name: string;
    imgSrc?: string;
};

type Props = {
    pokemon: Pokemon;
};

function PokemonCard({ pokemon }: Props) {
    return (
        <div>
            <h2>{pokemon.name}</h2>
            {pokemon.imgSrc && (
                <img src={pokemon.imgSrc} alt={pokemon.name} width={200} />
            )}
        </div>
    );
}

export default PokemonCard;