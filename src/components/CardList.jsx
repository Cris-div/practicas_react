import Card from "./Card";

const CardList = ({ characters }) => {
  return (
    <div className="row">
      {characters.map((char) => (
        <Card key={char.id} character={char} />
      ))}
    </div>
  );
};

export default CardList;
