
const API_URL = "https://rickandmortyapi.com/api";

export async function buscarPersonagens(pagina = 1, filtros = {}) {
  const parametros = new URLSearchParams({
    page: pagina,
    ...filtros
  });

  const resposta = await fetch(
    `${API_URL}/character?${parametros}`
  );

  if (!resposta.ok) {
    throw new Error("Não foi possível buscar os personagens.");
  }

  return await resposta.json();
}

export async function buscarEpisodios(pagina = 1, filtros = {}) {
  const parametros = new URLSearchParams({
    page: pagina,
    ...filtros
  });

  const resposta = await fetch(
    `${API_URL}/episode?${parametros}`
  );

  if (!resposta.ok) {
    throw new Error("Não foi possível buscar os episódios.");
  }

  return await resposta.json();
}
