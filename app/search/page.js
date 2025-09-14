import Link from "next/link";

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const IMAGE_BASE = "https://image.tmdb.org/t/p/w300";

async function searchMovies(query) {
  const res = await fetch(
    `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&language=es-ES&query=${encodeURIComponent(query)}&page=1&include_adult=false`,
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error("Error searching movies");
  const data = await res.json();
  return data.results || [];
}

export default async function SearchPage({ searchParams }) {
  const q = (searchParams?.q || "").trim();

  if (!q) {
    return (
      <section>
        <h1>Buscar películas</h1>
        <form method="get" action="/search" style={{ marginBottom: 12 }}>
          <input name="q" placeholder="Escribe el título..." defaultValue="" />
          <button type="submit" style={{ marginLeft: 8 }}>Buscar</button>
        </form>
        <p>Introduce un término y presiona Buscar.</p>
      </section>
    );
  }

  const results = await searchMovies(q);

  return (
    <section>
      <h1>Resultados para: "{q}"</h1>
      <form method="get" action="/search" style={{ marginBottom: 12 }}>
        <input name="q" defaultValue={q} />
        <button type="submit" style={{ marginLeft: 8 }}>Buscar</button>
      </form>

      {results.length === 0 ? (
        <p>No se encontraron películas.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))" }}>
          {results.map(m => (
            <li key={m.id} style={{ border: "1px solid #eee", padding: 8, borderRadius: 6 }}>
              <Link href={`/movie/${m.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                {m.poster_path ? (
                  <img src={`${IMAGE_BASE}${m.poster_path}`} alt={m.title} style={{ width: "100%", borderRadius: 4 }} />
                ) : (
                  <div style={{ width: "100%", height: 270, background: "#ccc", borderRadius: 4 }} />
                )}
                <h3 style={{ margin: "8px 0 4px" }}>{m.title}</h3>
                <p style={{ margin: 0, fontSize: 14 }}>Rating: {m.vote_average}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}