import {useState} from 'react';
import './Counter.css';
export default function Counter() {
    const [count, setCount] = useState(0);

    const increaseCount = () =>{
        setCount(count + 1);
    }
    const decreaseCount = () =>{
        setCount(count - 1);
    }
    const resetCount = () =>{
        setCount(0);
    }

  return (
    <div className="counter-container">
      <h1>Counter Component</h1>
      <div>
        <button type='buttton' onClick={increaseCount}>+</button>
            <h1>{count}</h1>
            <button type='button' onClick={decreaseCount}>-</button>
            <div>
                <button type='button' onClick={resetCount}>Reset</button>
            </div>
        </div>
      </div>
  )
}