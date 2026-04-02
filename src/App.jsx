// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>WellcomeVite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more wellcome Students
//       </p>
//     </>
//   )
// }

// export default App
import React, { useState } from "react";
import "./App.css";

const Card = ({ title, children }) => {
  return (
    <div className="card">
      <h3>{title}</h3>
      {children}
    </div>
  );
};

export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const parseArray = (str) =>
    str.split(",").map((item) => item.trim());

  return (
    <div className="container">
      <h1>React Utility Dashboard</h1>

      {/* Remove Duplicates */}
      <Card title="Remove Duplicates">
        <input
          type="text"
          placeholder="e.g. 1,2,2,3"
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={() =>
            setResult([...new Set(parseArray(input))].join(", "))
          }
        >
          Process
        </button>
      </Card>

      {/* Reverse String */}
      <Card title="Reverse String">
        <input onChange={(e) => setInput(e.target.value)} />
        <button
          onClick={() =>
            setResult(input.split("").reverse().join(""))
          }
        >
          Reverse
        </button>
      </Card>

      {/* Even / Odd */}
      <Card title="Even & Odd Numbers">
        <input
          placeholder="1,2,3,4"
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={() => {
            const arr = parseArray(input).map(Number);
            const even = arr.filter((n) => n % 2 === 0);
            const odd = arr.filter((n) => n % 2 !== 0);
            setResult(`Even: ${even} | Odd: ${odd}`);
          }}
        >
          Find
        </button>
      </Card>

      {/* Largest Number */}
      <Card title="Largest Number">
        <input onChange={(e) => setInput(e.target.value)} />
        <button
          onClick={() =>
            setResult(Math.max(...parseArray(input).map(Number)))
          }
        >
          Find
        </button>
      </Card>

      {/* Count Vowels */}
      <Card title="Count Vowels">
        <input onChange={(e) => setInput(e.target.value)} />
        <button
          onClick={() => {
            const count = input.match(/[aeiou]/gi)?.length || 0;
            setResult(count);
          }}
        >
          Count
        </button>
      </Card>

      {/* Capitalize */}
      <Card title="Capitalize First Letter">
        <input onChange={(e) => setInput(e.target.value)} />
        <button
          onClick={() =>
            setResult(
              input.charAt(0).toUpperCase() + input.slice(1)
            )
          }
        >
          Capitalize
        </button>
      </Card>

      {/* Remove Falsy */}
      <Card title="Remove Falsy Values">
        <input placeholder="0,false,,5,null" onChange={(e) => setInput(e.target.value)} />
        <button
          onClick={() =>
            setResult(
              parseArray(input)
                .filter(Boolean)
                .join(", ")
            )
          }
        >
          Clean
        </button>
      </Card>

      {/* Array Sum */}
      <Card title="Array Sum">
        <input onChange={(e) => setInput(e.target.value)} />
        <button
          onClick={() =>
            setResult(
              parseArray(input)
                .map(Number)
                .reduce((a, b) => a + b, 0)
            )
          }
        >
          Sum
        </button>
      </Card>

      {/* Add Numbers (Alternative) */}
      <Card title="Add Numbers (Loop Method)">
        <input onChange={(e) => setInput(e.target.value)} />
        <button
          onClick={() => {
            let sum = 0;
            parseArray(input).forEach((n) => (sum += Number(n)));
            setResult(sum);
          }}
        >
          Add
        </button>
      </Card>

      {/* Missing Number */}
      <Card title="Find Missing Number (1-n)">
        <input placeholder="1,2,4,5" onChange={(e) => setInput(e.target.value)} />
        <button
          onClick={() => {
            const arr = parseArray(input).map(Number);
            const n = arr.length + 1;
            const total = (n * (n + 1)) / 2;
            const sum = arr.reduce((a, b) => a + b, 0);
            setResult(total - sum);
          }}
        >
          Find
        </button>
      </Card>

      <div className="result">
        <h2>Output:</h2>
        <p>{result}</p>
      </div>
    </div>
  );
}
