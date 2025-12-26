import { useState } from "react";

function App() {
  const [movies, setMovies] = useState([]);

  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");

  const [nextId, setNextId] = useState(1);

  const addMovie = () => {
    if (title.trim()) {
      setMovies([...movies, { id: nextId, title, rating, review }]);
      setNextId(nextId + 1);
      setTitle("");
      setRating(0);
      setReview("");
    }
  };

  const removeMovie = (id) => {
    const filtered = movies.filter((m) => m.id !== id);
    const reassigned = filtered.map((m, index) => ({ ...m, id: index + 1 }));
    setMovies(reassigned);
    setNextId(reassigned.length + 1);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Movies Watch List
      </h1>

      {/* Add Movie Form */}
      <div
        style={{
          marginBottom: "30px",
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "8px",
          backgroundColor: "#f9f9f9",
        }}
      >
        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontSize: "18px", fontWeight: "500" }}>Title </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              fontSize: "16px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              marginTop: "5px",
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontSize: "18px", fontWeight: "500" }}>Rating </label>
          <div style={{ marginTop: "5px" }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                style={{
                  fontSize: "28px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "0 2px",
                }}
              >
                {star <= rating ? "⭐" : "☆"}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontSize: "18px", fontWeight: "500" }}>Review </label>
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              minHeight: "70px",
              fontSize: "16px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              marginTop: "5px",
              fontFamily: "inherit",
            }}
          />
        </div>

        <div style={{ textAlign: "center" }}>
          <button
            onClick={addMovie}
            style={{
              padding: "10px 24px",
              cursor: "pointer",
              fontSize: "16px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "4px",
              fontWeight: "500",
            }}
          >
            Add Movie
          </button>
        </div>
      </div>

      {/* Movie List */}
      <div>
        {movies.map((movie) => (
          <div
            key={movie.id}
            style={{
              marginBottom: "15px",
              padding: "15px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              backgroundColor: "#fff",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ marginBottom: "5px", fontSize: "18px" }}>
                  <strong>{movie.title}</strong>{" "}
                  {movie.rating > 0 && "⭐".repeat(movie.rating)}
                </div>
                {movie.review && (
                  <div style={{ fontSize: "14px", color: "#666" }}>
                    {movie.review}
                  </div>
                )}
              </div>
              <button
                onClick={() => removeMovie(movie.id)}
                style={{
                  cursor: "pointer",
                  color: "red",
                  backgroundColor: "transparent",
                  border: "1px solid red",
                  borderRadius: "4px",
                  padding: "6px 12px",
                  fontSize: "14px",
                  marginLeft: "15px",
                }}
              >
                remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {movies.length === 0 && (
        <p style={{ textAlign: "center", color: "#999", fontSize: "16px" }}>
          No movies yet. Add your first movie!
        </p>
      )}
    </div>
  );
}

export default App;