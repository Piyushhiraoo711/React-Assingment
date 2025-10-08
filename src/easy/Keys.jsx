import React from "react";

const Keys = () => {
  const fruits = ["Apple", "Banana", "Mango", "Papaya", "Grapes"];
  return (
    <>
      <div>
        {fruits.map((fruit, index) => (
          <p key={index * 3}>{fruit}</p>
        ))}
      </div>
    </>
  );
};

export default Keys;
