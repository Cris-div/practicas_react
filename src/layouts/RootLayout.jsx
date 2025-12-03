import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import useStore from "../store/store";
import Header from "../components/Header";
import Footer from "../components/Footer";

const RootLayout = () => {
  const fetchCharacters = useStore((s) => s.fetchCharacters);

  useEffect(() => {
    fetchCharacters(1);
  }, [fetchCharacters]);

  return (
    <>
      <Header />
      <main className="container my-4">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default RootLayout;
