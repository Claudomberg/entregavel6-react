async function buscarPokemon(nome, signal) {
  const resposta = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(nome)}`,
    { signal }
  );

  if (resposta.status === 404) {
    return null;
  }

  if (!resposta.ok) {
    throw new Error("Erro ao buscar Pokémon.");
  }

  const dados = await resposta.json();

  return dados;
}

export default buscarPokemon;