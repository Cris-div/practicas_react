import { useEffect } from "react";
import useStore from "../store/store";
import CardList from "../components/CardList";

const Home = () => {
  const characters = useStore((s) => s.characters);
  const loading = useStore((s) => s.loading);
  const fetchCharacters = useStore((s) => s.fetchCharacters);

  useEffect(() => {
    fetchCharacters(1);
  }, [fetchCharacters]);

  return (
    <>
      {/* HERO */}
      <div className="p-5 mb-4 bg-light rounded-3 text-center">
        <h1 className="display-5 fw-bold">Rick & Morty SPA</h1>
        <p className="fs-5">
          Consumiendo una API pública usando Zustand + React Router
        </p>
      </div>

      <h3 className="mb-3">Personajes destacados</h3>

      {loading && <p>Cargando...</p>}

      {!loading && characters.length === 0 && (
        <p>No se encontraron personajes</p>
      )}

      {!loading && characters.length > 0 && (
        <CardList characters={characters.slice(0, 6)} />
      )}
    </>
  );
};

export default Home;
