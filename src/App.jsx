
import "./App.css";
import { useEffect, useState } from "react";
import { buscarPersonagens } from "./services/api";
import Episodes from "./pages/Episodes.jsx";

function App() {
  const [busca, setBusca] = useState("");
  const [status, setStatus] = useState("");
  const [especie, setEspecie] = useState("");
  const [genero, setGenero] = useState("");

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
          status: status,
          species: especie,
          gender: genero
        });

        setPersonagens(dados.results || []);
        setTotalPaginas(dados.info.pages);
      } catch (error) {
        setPersonagens([]);
        setTotalPaginas(1);
        setErro("Não foi possível carregar os personagens.");
      } finally {
        setCarregando(false);
      }
    }

    carregarPersonagens();
  }, [pagina, tela, busca, status, especie, genero]);

  function limparFiltros() {
    setBusca("");
    setStatus("");
    setEspecie("");
    setGenero("");
    setPagina(1);
  }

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

            <select
              value={especie}
              onChange={(e) => {
                setEspecie(e.target.value);
                setPagina(1);
              }}
            >
              <option value="">Todas as espécies</option>
              <option value="Human">Humano</option>
              <option value="Alien">Alienígena</option>
              <option value="Humanoid">Humanoide</option>
              <option value="Robot">Robô</option>
              <option value="Animal">Animal</option>
            </select>

            <select
              value={genero}
              onChange={(e) => {
                setGenero(e.target.value);
                setPagina(1);
              }}
            >
              <option value="">Todos os gêneros</option>
              <option value="Female">Feminino</option>
              <option value="Male">Masculino</option>
              <option value="Genderless">Sem gênero</option>
              <option value="unknown">Desconhecido</option>
            </select>

            <button onClick={limparFiltros}>
              Limpar filtros
            </button>
          </div>

          {carregando && <p>Carregando personagens...</p>}

          {erro && <p>{erro}</p>}

          {!carregando && !erro && personagens.length === 0 && (
            <p>Nenhum personagem encontrado.</p>
          )}

          {!carregando && !erro && (
            <div>
              {personagens.map((personagem) => (
                <article key={personagem.id}>
                  <img
                    src={personagem.image}
                    alt={personagem.name}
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
          )}

          {!carregando && !erro && personagens.length > 0 && (
            <div>
              <button
                onClick={() => setPagina(pagina - 1)}
                disabled={pagina === 1}
              >
                Página anterior
              </button>

              <span>
                Página {pagina} de {totalPaginas}
              </span>

              <button
                onClick={() => setPagina(pagina + 1)}
                disabled={pagina === totalPaginas}
              >
                Próxima página
              </button>
            </div>
          )}
        </main>
      ) : (
        <Episodes />
      )}
    </div>
  );
}

export default App;
