import { useEffect, useState } from "react";
import { buscarPersonagens } from "./services/api";
import Episodes from "./pages/Episodes.jsx";
function App() {
  const [busca, setBusca] = useState("");
const [status, setStatus] = useState("");
  const [personagens, setPersonagens] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [tela, setTela] = useState("personagens");

  useEffect(() => {
    if (tela !== "personagens") return;

    async function carregarPersonagens() {
      setCarregando(true);
      setErro("");

      try {
        const dados = await buscarPersonagens(pagina, {
  name: busca,
  status: status
});
        setPersonagens(dados.results);
        setTotalPaginas(dados.info.pages);
      } catch (error) {
        setErro("Não foi possível carregar os personagens.");
      } finally {
        setCarregando(false);
      }
    }

    carregarPersonagens();
  }, [pagina, tela, busca, status]);
  return (
    <div>
      <h1>Rick and Morty Dashboard</h1>

      <nav>
        <button onClick={() => setTela("personagens")}>
          Personagens
        </button>

        <button onClick={() => setTela("episodios")}>
          Episódios
        </button>
      </nav>

      {tela === "personagens" ? (
        <main>
          <h2>Personagens</h2>
<div>
  <input
    type="text"
    placeholder="Buscar personagem pelo nome..."
    value={busca}
    onChange={(e) => {
      setBusca(e.target.value);
      setPagina(1);
    }}
  />

  <select
    value={status}
    onChange={(e) => {
      setStatus(e.target.value);
      setPagina(1);
    }}
  >
    <option value="">Todos os status</option>
    <option value="alive">Vivo</option>
    <option value="dead">Morto</option>
    <option value="unknown">Desconhecido</option>
  </select>
</div>
          {carregando && <p>Carregando personagens...</p>}
          {erro && <p>{erro}</p>}

          <div>
            {personagens.map((personagem) => (
              <article key={personagem.id}>
                <img
                  src={personagem.image}
                  alt={personagem.name}
                  width="150"
                />
                <h3>{personagem.name}</h3>
                <p>Status: {personagem.status}</p>
                <p>Espécie: {personagem.species}</p>
                <p>Gênero: {personagem.gender}</p>
                <p>Origem: {personagem.origin.name}</p>
                <p>Localização: {personagem.location.name}</p>
              </article>
            ))}
          </div>

          <button
            onClick={() => setPagina(pagina - 1)}
            disabled={pagina === 1}
          >
            Página anterior
          </button>

          <span> Página {pagina} de {totalPaginas} </span>

          <button
            onClick={() => setPagina(pagina + 1)}
            disabled={pagina === totalPaginas}
          >
            Próxima página
          </button>
        </main>
      ) : (
        <Episodes />
      )}
    </div>
  );
}

export default App;
