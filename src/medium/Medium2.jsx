import React, { useEffect, useState } from "react";

const Medium2 = () => {
  const [state, setState] = useState(false);
  const [count, setCount] = useState(10);

  useEffect(() => {
    console.log("Component Mounted");
    const intervalId = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);
    return () => {
      clearInterval(intervalId);
      console.log("Component Unmounted");
    };
  }, [state]);
  return (
    <>
      <div>
        <h1>Timer : {count}</h1>

        <div>
            {
                state ? <h2>Click to Component Mounted</h2> : <h2> Click to Component Unmounted</h2>
            }
        </div>
        <button onClick={() => setState((prev) => !prev)}>Click</button>
      </div>
    </>
  );
};

export default Medium2;
