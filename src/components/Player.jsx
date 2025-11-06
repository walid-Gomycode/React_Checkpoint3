import { Card } from "react-bootstrap";

const Player = ({
  /* Destructuring des props - default values */
  name = "Unknown",
  team = "Unknown",
  nationality = "Unknown",
  jerseyNumber = "Unknown",
  age = "Unknown",
  imageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe_2e-BS8K0G-4fLowtfSJ7H7g6oHeeIGpTw&s",
}) => {
  return (
    <div>
      <Card style={{ width: "18rem", height: "100%", padding: "3%" }}>
        {/* image du joueur */}
        <Card.Img variant="top" src={imageUrl} />
        {/* attributs du joueur . nom, nationalité, âge.. */}
        <Card.Body style={{maxHeight: "15rem", overflowY: "auto"}}>
          <Card.Title>{name}</Card.Title>
          <Card.Text as="div">
            <p>Nationalité : {nationality}</p>
            <p>Âge : {age}</p>
            <p>Équipe : {team}</p>
            <p>Numéro de maillot : {jerseyNumber}</p>
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Player;
