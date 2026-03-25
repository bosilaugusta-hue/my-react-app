const pokemonList = [
    {
        name: "bulbasaur",
        imgSrc:
            "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
    },
    {
        name: "mew",
    },
];

function PokemonCard() {
    // Choisir le Pokémon (change 0 → 1 pour tester)
    const pokemon = pokemonList[1];

    return (
        <figure>
            {/* Affichage conditionnel de l’image */}
            {pokemon.imgSrc !== undefined ? (
                <img src={pokemon.imgSrc} alt={pokemon.name} />
            ) : (
                <p>???</p>
            )}

            {/* Nom du Pokémon */}
            <figcaption>{pokemon.name}</figcaption>
        </figure>
    );
}

export default PokemonCard;