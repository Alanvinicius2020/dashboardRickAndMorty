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
        const dados = await buscarEpisodios(pagina, {
  name: busca
});
        setEpisodios(dados.results);
        setTotalPaginas(dados.info.pages);
      } catch (error) {
        setErro("Não foi possível carregar os episódios.");
      } finally {
        setCarregando(false);
      }
    }

    carregarEpisodios();
 }, [pagina, busca]);
  return (
    <main>
      <h1>Episódios de Rick and Morty</h1>
<input
  type="text"
  placeholder="Buscar episódio pelo nome..."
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
      {episodios.map((episodio) => (
        <article key={episodio.id}>
          <h2>{episodio.name}</h2>
          <p>Código: {episodio.episode}</p>
          <p>Data de exibição: {episodio.air_date}</p>
          <p>Temporada: {episodio.episode.substring(1, 3)}</p>
        </article>
      ))}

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
  );
}

export default Episodes;
