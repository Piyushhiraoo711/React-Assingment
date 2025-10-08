import { useState } from "react";
import "./App.css";
import Keys from "./easy/Keys";
import ConditionRender from "./easy/ConditionRender";
import Counter from "./easy/Counter";
import Medium1 from "./medium/Medium1";
import Medium2 from "./medium/Medium2";
import Todos from "./semi-hard/Todos";
import Semihard2 from "./semi-hard/Semihard2";
import Semihard3 from "./semi-hard/Semihard3";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* < Keys /> */}

      {/* < ConditionRender /> */}

      {/* < Counter /> */}

      {/* < Medium1 /> */}

      {/* < Medium2 /> */}

      < Todos />

      {/* <Semihard2 /> */}

      {/* < Semihard3 /> */}
    </>
  );
}

export default App;
