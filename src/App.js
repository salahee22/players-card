import React from "react";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import PlayersList from "./Components/PlayersList";
 
function App() {
  return (
    <div className="app-container">   
 
     
      <header className="app-header">
        <p className="app-pre-title">UEFA Champions League</p>
        <h1 className="app-main-title">Player Cards</h1>
        <p className="app-subtitle">Click on the card to see the details.</p>   
        <div className="ucl-line" />   
      </header>
 
     
      <PlayersList />
 
    </div>
  );
}
 
export default App;