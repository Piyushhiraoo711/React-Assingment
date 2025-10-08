import React, { useState } from "react";

const ConditionRender = () => {
  const list = [11, 12, 13, 14, 15];
  const [show, setShow] = useState(true);
  return (
    <>
      <div>
        {show
          ? list.map((item, index) => <div key={index + 10}>{item} </div>)
          : null}
      </div>
      <div>
        <button onClick={() => setShow(!show)}>show</button>
      </div>
    </>
  );
};

export default ConditionRender;
