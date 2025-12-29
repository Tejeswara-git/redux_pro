import React from "react";
import Navabar from "./Components/Navabar";
import Postdisplay from "./Components/Postdisplay";
import Newcomments from "./Components/Newcomments";
import Newsubs from "./Components/Newsubs";
import "./App.css";

const App = () => {
  return (
    <div>
      <Navabar />
      <div className="layout">
        <div className="main-content">
          <Postdisplay />
        </div>
        <div className="sidebar">
          <h2>Comments</h2>
          <Newcomments />
          <h2>Subscriptions</h2>
          <Newsubs />
        </div>
      </div>
    </div>
  );
};

export default App;
