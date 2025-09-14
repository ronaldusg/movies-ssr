import Link from "next/link";

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const IMAGE_BASE = "https://image.tmdb.org/t/p/w300";

async function fetchPopularMovies() {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_API_KEY}&language=es-ES&page=1`,
    { cache: "no-store" } // for SSR fresh content
  );
  if (!res.ok) throw new Error("Error fetching popular movies");
  const data = await res.json();
  return data.results || [];
}

export default async function Page() {
  const movies = await fetchPopularMovies();

  return (
    <section>
      <h1>Películas populares</h1>
      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))" }}>
        {movies.map((m) => (
          <li key={m.id} style={{ border: "1px solid #eee", padding: 8, borderRadius: 6 }}>
            <Link href={`/movie/${m.id}`} style={{ textDecoration: "none", color: "inherit" }}>
              <div>
                {m.poster_path ? (
                  <img src={`${IMAGE_BASE}${m.poster_path}`} alt={m.title} style={{ width: "100%", borderRadius: 4 }} />
                ) : (
                  <div style={{ width: "100%", height: 270, background: "#ccc", borderRadius: 4 }} />
                )}
                <h3 style={{ margin: "8px 0 4px" }}>{m.title}</h3>
                <p style={{ margin: 0, fontSize: 14 }}>Rating: {m.vote_average}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}