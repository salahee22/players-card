import React, { useState } from "react";
import Player from "./Player";
import players from "../Players";
import "./PlayersList.css";
 
const PlayersList = () => {
  
  const [activeFilter, setActiveFilter] = useState("Tous");
 
  
  const positions = ["Tous", ...new Set(players.map((p) => p.position))];
 

  const filtered =
    activeFilter === "Tous"
      ? players
      : players.filter((p) => p.position === activeFilter);
 
  return (
    <div>
     
      <div className="filter-bar">
        {positions.map((pos) => (
          <button
            key={pos}
            className={`filter-btn ${activeFilter === pos ? "active" : ""}`}
            onClick={() => setActiveFilter(pos)}
          >
            {pos}
          </button>
        ))}
      </div>
 

      <div className="players-grid">
        {filtered.length > 0 ? (
          filtered.map((player) => (
            <Player key={player.name} {...player} />
          ))
        ) : (
          <p className="no-players">Aucun joueur pour ce poste.</p>
        )}
      </div>
    </div>
  );
};
 
export default PlayersList;