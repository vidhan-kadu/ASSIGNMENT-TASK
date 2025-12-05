import movies from "../data/movies";
import { Link } from "react-router-dom";

export default function Movies() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Movies</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px"
      }}>
        {movies.map(movie => (
          <div key={movie.id} style={{
            border: "1px solid #ccc",
            padding: "10px",
            borderRadius: "8px"
          }}>
            <img src={movie.img} width="100%" height="200" />
            <h3>{movie.title}</h3>
            <p>{movie.desc}</p>
            <Link to={`/movie/${movie.id}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
