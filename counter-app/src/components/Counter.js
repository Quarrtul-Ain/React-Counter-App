import React, { useState } from 'react';
import './Counter.css'; 

function Counter() {
  const [count, setCount] = useState(0); 

  //Functions to update the count
  const handleIncrement = () => setCount(prev => prev + 1);
  const handleDecrement = () => setCount(prev => prev - 1);
  const handleReset = () => setCount(0);

  
  return (
    <div className="counter-container">
      <h1>Counter_App</h1>
      <div className="display">{count}</div>
      <div className="button-group">
        <button onClick={handleDecrement} className="btn">−</button>
        <button onClick={handleReset} className="btn reset">Reset</button>
        <button onClick={handleIncrement} className="btn">+</button>
      </div>
    </div>
  );
}

export default Counter;
