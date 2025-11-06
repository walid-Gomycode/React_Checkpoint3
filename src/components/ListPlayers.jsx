import joueurs from "../players";
import Player from "./Player";

const ListePlayers = () => {
  return (
    <div style={{marginBottom:"20px"}}>
      {/* titre */}
      <h2 style={{ margin: "20px" }}>List of Famous Players</h2>
      {/* Affichage de la liste des joueurs - flex */}
      <div className="list-card">
        {joueurs.map((joueur, index) => (
          <Player {...joueur} key={index}></Player>
        ))}
      </div>
    </div>
  );
};

export default ListePlayers;
