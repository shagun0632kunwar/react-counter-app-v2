import { useState } from "react";
import { useEffect } from "react";

const Counter = () => {
  const [count, setCount] = useState(() => {
    return Number(localStorage.getItem("count")) || 0;
  });

  useEffect(() => {
    localStorage.setItem("count", count);
  }, [count]);
  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
      <button
        disabled={count === 0}
        onClick={() => setCount((prev) => prev - 1)}
      >
        Decrement
      </button>
      <button onClick={() => setCount(0)}>Reset</button>
    </>
  );
};
export default Counter;
