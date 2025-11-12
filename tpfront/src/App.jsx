// src/App.jsx
import { Routes, Route } from "react-router-dom";
import { Container } from "@mui/material";
import { Navbar } from "./componentes/layout/Navbar";
import HomePage from "./pages/HomePage";               // ⬅️ Nueva home con carrusel
import RecetasListPage from "./pages/RecetasListPage";
import RecetasDetallePage from "./pages/RecetasDetallePage";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* Home con carrusel/featured */}
        <Route
          path="/"
          element={
            <Container maxWidth="xl" disableGutters sx={{ pb: 3 }}>
              <HomePage />
            </Container>
          }
        />

        {/* Listado de recetas */}
        <Route
          path="/recetas"
          element={
            <Container maxWidth="lg" sx={{ py: 3 }}>
              <RecetasListPage />
            </Container>
          }
        />

        {/* Detalle de receta */}
        <Route
          path="/recetas/:id"
          element={
            <Container maxWidth="md" sx={{ py: 3 }}>
              <RecetasDetallePage />
            </Container>
          }
        />

        {/* 404 */}
        <Route
          path="*"
          element={
            <Container maxWidth="lg" sx={{ py: 6 }}>
              <NotFound />
            </Container>
          }
        />
      </Routes>
    </>
  );
}
