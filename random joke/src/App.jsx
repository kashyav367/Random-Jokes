import { useEffect, useState } from "react";
import "./App.css";

export default function Ankit() {
  const [jokes, setJokes] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getRandomJoke() {
    try {
      setLoading(true);
      const response = await fetch(
        "https://api.freeapi.app/api/v1/public/randomjokes"
      );
      const data = await response.json();

     setJokes(data?.data?.data.sort(() => 0.5 - Math.random()));
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getRandomJoke();
  }, []);

  return (
    <div className="app">
      <h1> Random Jokes</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          {jokes.map((joke, index) => (
            <div className="card" key={index}>
              <p className="joke-text">{joke.content}</p>
            </div>
          ))}

          <button onClick={getRandomJoke}>New Jokes</button>
        </>
      )}
    </div>
  );
}


