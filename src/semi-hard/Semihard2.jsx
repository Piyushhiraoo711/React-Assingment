import React, { useEffect, useState, useRef } from "react";

const Semihard2 = () => {
  const [counter, setCounter] = useState(0);
  let tiemrId = useRef(0);

  function startTimer() {
    console.log("start timer");
    setInterval(() => {
      tiemrId.current = tiemrId.current + 1;
      console.log(tiemrId.current);
    }, 1000);
  }

  return (
    <>
      <div>
        <h1>Counter : {counter}</h1>
        <div>
          <h2>Timer: {tiemrId.current} </h2>
          <button onClick={startTimer}>Start Timer</button>
        </div>
        <button onClick={() => setCounter((prev) => prev + 1)}>
          Increase Counter{" "}
        </button>
      </div>
    </>
  );
};

export default Semihard2;
