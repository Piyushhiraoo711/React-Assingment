import React, { useState } from "react";

const Medium1 = () => {
  const [input, setInput] = useState('');
  const [students, setStudents] = useState([
    "Ponter",
    "kety",
    "Monrty",
    "Jenny",
    "leti",
  ]);

  function addStudent(){
    if(input.trim() != ''){
      setStudents(prev => [...prev, input]);
      setInput('')
    }
  } 

  return (
    <>
      {students.map((student, idx) => (
        <div key={Math.random()+10 -idx}>{student}</div>
      ))}

      <div>
        <div>
          <h2>Add a student</h2>
        </div>
        <div>
          <input
            value={input}
            type="text"
            placeholder="Student Name.."
            required
            name="name"
            onChange={(e)=>setInput(e.target.value)}
          />
        </div>
        <button onClick={addStudent}>Add</button>
      </div>
    </>
  );
};

export default Medium1;
