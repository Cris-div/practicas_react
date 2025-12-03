import { useEffect } from "react";
import useStore from "../store/store";
import CardList from "../components/CardList";

const Entities = () => {
  const characters = useStore((s) => s.characters);
  const page = useStore((s) => s.page);
  const totalPages = useStore((s) => s.totalPages);
  const fetchCharacters = useStore((s) => s.fetchCharacters);
  const setPage = useStore((s) => s.setPage);
  const loading = useStore((s) => s.loading);

  useEffect(() => {
    fetchCharacters(page);
  }, []);

  const nextPage = () => {
    if (page < totalPages) {
      fetchCharacters(page + 1);
      setPage(page + 1);
    }
  };

  const prevPage = () => {
    if (page > 1) {
      fetchCharacters(page - 1);
      setPage(page - 1);
    }
  };

  return (
    <>
      <h2 className="mb-4">Listado de Personajes</h2>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <CardList characters={characters} />
      )}

      <div className="d-flex justify-content-center gap-3 mt-4">
        <button
          className="btn btn-secondary"
          onClick={prevPage}
          disabled={page === 1}
        >
          Prev
        </button>

        <span className="align-self-center fw-bold">
          Página {page} de {totalPages}
        </span>

        <button
          className="btn btn-primary"
          onClick={nextPage}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </>
  );
};

export default Entities;
