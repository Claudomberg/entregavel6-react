import { useState, useEffect } from "react";
import buscarPokemon from "./services/api";
import Formulario from "./components/Formulario/Formulario";
import PokemonCard from "./components/PokemonCard/PokemonCard";

function App() {
  const [nome, setNome] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  const [naoEncontrado, setNaoEncontrado] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function carregarPokemon() {
      try {
        const dados = await buscarPokemon(
          "pikachu",
          controller.signal
        );

        setPokemon(dados);
        setNaoEncontrado(dados === null);
      } catch (error) {
        if (error.name !== "AbortError") {
          setErro("Erro ao carregar Pokémon.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    carregarPokemon();

    return () => controller.abort();
  }, []);

  async function pesquisar() {
    if (nome.trim() === "" || loading) {
      return;
    }

    setLoading(true);
    setErro("");
    setPokemon(null);
    setNaoEncontrado(false);

    try {
      const dados = await buscarPokemon(
        nome.trim().toLowerCase()
      );

      if (dados === null) {
        setNaoEncontrado(true);
      } else {
        setPokemon(dados);
      }
    } catch {
      setErro("Não foi possível realizar a busca.");
    } finally {
      setLoading(false);
    }
  }

  function limpar() {
    setNome("");
    setPokemon(null);
    setErro("");
    setNaoEncontrado(false);
  }

  return (
    <main className="p-5">
      <h1 className="text-2xl font-bold mb-4">
        Buscador de Pokémon
      </h1>

      <Formulario
        nome={nome}
        setNome={setNome}
        buscar={pesquisar}
      />

      {loading && <p>Carregando...</p>}

      {erro && (
        <p className="text-red-500">{erro}</p>
      )}

      {naoEncontrado && (
        <div className="bg-yellow-100 p-4 rounded">
          <h2 className="font-bold">
            Pokémon não encontrado
          </h2>

          <p>Verifique o nome ou ID informado.</p>
        </div>
      )}

      {pokemon && (
        <PokemonCard pokemon={pokemon} />
      )}

      {!loading && (
        <button
          onClick={limpar}
          className="bg-gray-500 text-white p-2 rounded mt-4"
        >
          Limpar
        </button>
      )}
    </main>
  );
}

export default App;