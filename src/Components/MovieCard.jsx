import "./MovieCard.css";
import { useState } from "react";
function MovieCard({ movie }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="movie-card">
      <div className="image-container">
        <img src={movie.posterSrc} />
      </div>

      <div className="movie-info">
        <h2>{movie.name}</h2>
      </div>

      <div>
        <button
          className="likeButton"
          onClick={() => {
            setLiked(!liked);
          }}
        >
          {liked ? "💗" : "🤍"}
        </button>
      </div>
    </div>
  );
}

export default MovieCard;
