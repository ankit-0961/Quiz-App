// import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
// import "./App.css";

// function App() {
//   return <></>;
// }

// export default App;

import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <Navbar /> {/* Navbar is used here */}
      <h1>Hello React!</h1>
      <p>This is my first React project with a Navbar.</p>
    </div>
  );
}

export default App;
