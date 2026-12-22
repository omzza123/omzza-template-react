import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <main className="card">
      <h1>Hello from OmzzaCloud</h1>
      <p>This app is built with React and Vite. Edit <code>src/App.jsx</code>, push, and your site updates.</p>
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        Clicked {count} {count === 1 ? "time" : "times"}
      </button>
    </main>
  );
}
