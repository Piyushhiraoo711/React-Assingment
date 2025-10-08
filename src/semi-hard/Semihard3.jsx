import React, {useState , useEffect} from 'react'

const Semihard3 = () => {
 const [count, setCount] = useState(0);

  useEffect(() => {
 
    const intervalId = setInterval(() => {
      setCount(prevCount => prevCount + 1);
    }, 1000);

  
    return () => {
    
      clearInterval(intervalId);
      console.log('Timer cleanup performed');
    };
  }, [count]); 

  return (
    <div>
      <h1>Count: {count}</h1>
    </div>
  );
}

export default Semihard3