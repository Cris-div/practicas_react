const Card = ({ character }) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow h-100">
        <img
          src={character.image}
          className="card-img-top"
          alt={character.name}
        />
        <div className="card-body">
          <h5 className="card-title">{character.name}</h5>
          <p className="card-text">
            <strong>Status:</strong> {character.status} <br />
            <strong>Species:</strong> {character.species}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Card;
