function PokemonCard({ pokemon }: any) {
    return (
        <div>
            <h2>{pokemon.name}</h2>
            <img src={pokemon.imgSrc} />
        </div>
    );
}

export default PokemonCard;