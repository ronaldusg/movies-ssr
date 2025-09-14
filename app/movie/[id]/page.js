import Link from "next/link";

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

async function fetchMovie(id) {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${TMDB_API_KEY}&language=es-ES`,
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error("Error fetching movie");
  return res.json();
}

export default async function MoviePage({ params }) {
  const { id } = params;
  const movie = await fetchMovie(id);

  return (
    <article>
      <Link href="/">← Volver</Link>
      <h1>{movie.title}</h1>
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
        {movie.poster_path && (
          <img src={`${IMAGE_BASE}${movie.poster_path}`} alt={movie.title} style={{ width: 300, borderRadius: 6 }} />
        )}
        <div>
          <p><strong>Sinopsis:</strong> {movie.overview || "Sin sinopsis disponible."}</p>
          <p><strong>Fecha de estreno:</strong> {movie.release_date}</p>
          <p><strong>Duración:</strong> {movie.runtime ? `${movie.runtime} min` : "N/D"}</p>
          <p><strong>Calificación:</strong> {movie.vote_average}</p>
          {movie.genres && movie.genres.length > 0 && (
            <p><strong>Géneros:</strong> {movie.genres.map(g => g.name).join(", ")}</p>
          )}
        </div>
      </div>
    </article>
  );
}