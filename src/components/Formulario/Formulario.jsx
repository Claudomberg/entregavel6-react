function Formulario({ nome, setNome, buscar }) {
  function handleSubmit(event) {
    event.preventDefault();
    buscar();
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-5">
      <input
        type="text"
        placeholder="Nome ou ID do Pokémon"
        value={nome}
        onChange={event => setNome(event.target.value)}
        className="border p-2 rounded"
      />

      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded"
      >
        Buscar
      </button>
    </form>
  );
}

export default Formulario;
