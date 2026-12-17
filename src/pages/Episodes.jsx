
import "../App.css";
import { useEffect, useState } from "react";
import { buscarEpisodios } from "../services/api";

function Episodes() {
  const [episodios, setEpisodios] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");

  useEffect(() => {
    async function carregarEpisodios() {
      setCarregando(true);
      setErro("");

      try {
        const termo = busca.trim();

        const filtros = termo.match(/^S\d{1,2}E\d{1,2}$/i)
          ? { episode: termo.toUpperCase() }
          : { name: termo };

        const dados = await buscarEpisodios(pagina, filtros);

        setEpisodios(dados.results || []);
        setTotalPaginas(dados.info.pages);
      } catch (error) {
        setEpisodios([]);
        setTotalPaginas(1);
        setErro("Não foi possível carregar os episódios.");
      } finally {
        setCarregando(false);
      }
    }

    carregarEpisodios();
  }, [pagina, busca]);

  return (
    <main>
      <h2>Episódios de Rick and Morty</h2>

      <input
        type="text"
        placeholder="Buscar por nome ou código (S01E01)..."
        value={busca}
        onChange={(e) => {
          setBusca(e.target.value);
          setPagina(1);
        }}
      />

      {carregando && <p>Carregando episódios...</p>}

      {erro && <p>{erro}</p>}

      {!carregando && !erro && episodios.length === 0 && (
        <p>Nenhum episódio encontrado.</p>
      )}

      {!carregando && !erro && episodios.map((episodio) => {
        const temporada = episodio.episode.substring(1, 3);
        const numero = episodio.episode.substring(4, 6);

        return (
          <article key={episodio.id}>
            <h3>{episodio.name}</h3>
            <p>Código: {episodio.episode}</p>
            <p>Temporada: {Number(temporada)}</p>
            <p>Número do episódio: {Number(numero)}</p>
            <p>Data de exibição: {episodio.air_date}</p>
          </article>
        );
      })}

      {!carregando && !erro && episodios.length > 0 && (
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
  );
}

export default Episodes;
