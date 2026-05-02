
 
import React, { useState } from "react";
import { Card, Badge } from "react-bootstrap";
import PropTypes from "prop-types";
import "./Player.css";
 


 
const UCLBadge = () => (
  <svg className="ucl-badge" viewBox="0 0 40 40">
    
    <text
      x="20" y="26"
      textAnchor="middle"
      fontSize="18"
      fill="#c8a84b"
      fontWeight="900"
    >
      
    </text>
  </svg>
);
 
// Composant Player 
const Player = ({
  name,
  team,
  nationality,
  flag,
  age,
  position,
  rating,
  image,
}) => {
  //  retournement de la carte     
  const [flipped, setFlipped] = useState(false);
 
  return (
    <div
      className="player-card-wrapper"
      onClick={() => setFlipped(!flipped)}
      title="Cliquer pour retourner"
    >
      <div className={`player-card-inner ${flipped ? "flipped" : ""}`}>
 
       
        <Card className="player-card-front">
 
          {/* Photo  */}
          <div
            className="player-bg-photo"
            style={{ backgroundImage: `url(${image})` }}
          />
 
         
          
 
         
          
 
         
          <div className="player-rating">{rating}</div>
 
         
          <UCLBadge />
 
          
          
 
           
            
    
        </Card>
 
       
        <Card className="player-card-back">
 
          
         
 
          <p className="back-title">Fiche joueur</p>
 
         
          {[
            ["Nom",         name],    
            ["Club",        team],
            ["Nationalité", ` ${nationality}`],
            ["Âge",         `${age} ans`],
            ["Poste",       position],
            ["Note",        `${rating} / 99`],
          ].map(([k, v]) => (
            <div key={k} className="back-row">
              <span className="back-key">{k}</span>
              <span className="back-val">{v}</span>
            </div>
          ))}
 
          <p className="flip-hint">Cliquer pour revenir</p>
        </Card>
 
      </div>
    </div>
  );
};
 

Player.defaultProps = {
  name:        "Joueur inconnu",
  team:        "Club inconnu",
  nationality: "Inconnue",
  
  jerseyNumber: 0,
  age:         0,
  position:    "N/A",
  rating:      75,
  
};
 

Player.propTypes = {
  name:         PropTypes.string,
  team:         PropTypes.string,
  nationality:  PropTypes.string,

  jerseyNumber: PropTypes.number,
  age:          PropTypes.number,
  position:     PropTypes.string,
  rating:       PropTypes.number,
  image:        PropTypes.string,
};
 
export default Player;