import './App.css'
import BallNumber from "./BallNumber.tsx";
import {useState} from "react";

const App = () => {
  const [balls, setBallNumber] = useState<number[]>([5, 11, 16, 23, 32]);

  const newNumbers = () => {
    const numbers: number[] = [];

    for(let i = 0; i < 5; i++) {
      let random = Math.floor(Math.random() * 32) + 5;

      while (numbers.includes(random)) {
        random = Math.floor(Math.random() * 32) + 5;
      }

      numbers.push(random);
    }

    numbers.sort((a, b) => a - b);

    setBallNumber(numbers);
  }

  return (
      <>
        <div className='ballsNumbers'>
          <BallNumber ball={balls[0]}/>
          <BallNumber ball={balls[1]}/>
          <BallNumber ball={balls[2]}/>
          <BallNumber ball={balls[3]}/>
          <BallNumber ball={balls[4]}/>
        </div>

        <button onClick={newNumbers} className='ballButton'>New numbers</button>
      </>

  )
}

export default App
