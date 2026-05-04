import { useEffect, useState } from "react";
import "./App.css";

export default function Ankit() {
  const [value, setValue] = useState([]);
  console.log("value", value);

  useEffect(() => {
    async function getRandomJoke() {
      const response = await fetch(
        "https://api.freeapi.app/api/v1/public/randomjokes",
      );
      const data = await response.json();
      setValue(data.data.data);
    }
    getRandomJoke();
  }, []);

  return (
    <>
      {value.map((e) => {
        return <div>{e.content}</div>;
      })}
    </>
  );
}
