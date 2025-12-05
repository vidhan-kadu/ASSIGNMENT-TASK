import { useParams, Link } from "react-router-dom";
import movies from "../data/movies";

export default function MovieDetails() {
  const { id } = useParams();
  const movie = movies.find(m => m.id == id);

  return (
    <div style={{ padding: "20px" }}>
      <h1>{movie.title}</h1>
      <img src={movie.img} width="200" />
      <p>{movie.desc}</p>

      <Link to={`/book/${movie.id}`}>
        <button style={{ marginTop: "15px" }}>Book Seat</button>
      </Link>
    </div>
  );
}
