import React, { useState } from "react";

const Counter = () => {
  const [counter, setCounter] = useState(0);
  return (
    <>
      <div>
        <div>
          <h2>Counter : {counter}</h2>
        </div>
        <div>
          <button onClick={() => setCounter((prev) => prev + 1)}>Add</button>
          <button onClick={() => setCounter((prev) => prev - 1)}>Minus</button>
          <button onClick={() => setCounter(0)}>Reset</button>
        </div>
      </div>
    </>
  );
};

export default Counter;
