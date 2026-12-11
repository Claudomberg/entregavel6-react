function PokemonCard({ pokemon }) {
  return (
    <div className="border p-4 rounded max-w-sm">
      <h2 className="text-xl font-bold capitalize">
        {pokemon.name}
      </h2>

      <img
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
        className="w-32"
      />

      <p>ID: {pokemon.id}</p>

      <p>Altura: {pokemon.height / 10} m</p>

      <p>Peso: {pokemon.weight / 10} kg</p>

      <p>
        Tipo: {pokemon.types.map(item => item.type.name).join(", ")}
      </p>
    </div>
  );
}

export default PokemonCard;