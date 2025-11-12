// src/contexts/RecetasContext.jsx
import PropTypes from "prop-types";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import recetasData from "../data/recetas.json";

export const RecetasContext = createContext(null);

export function RecetasProvider({ children }) {
  const [recetas, setRecetas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [favoritos, setFavoritos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("fav_recetas")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("fav_recetas", JSON.stringify(favoritos));
  }, [favoritos]);

  // CARGA INMEDIATA (sin setTimeout)
  useEffect(() => {
    try {
      if (!Array.isArray(recetasData)) {
        throw new TypeError("El archivo recetas.json no es un array");
      }
      setRecetas(recetasData);
      console.log("[CTX] recetas cargadas:", recetasData.length);
    } catch (e) {
      console.error("[CTX] error:", e);
      setError(e.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getRecetaById = useCallback(
    (id) => {
      const r = recetas.find((x) => String(x.id) === String(id)) || null;
      console.log("[CTX] getRecetaById", id, "=>", r ? r.titulo : "null");
      return r;
    },
    [recetas]
  );

  const toggleFav = useCallback((id) => {
    setFavoritos((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const value = useMemo(
    () => ({ recetas, isLoading, error, favoritos, getRecetaById, toggleFav }),
    [recetas, isLoading, error, favoritos, getRecetaById, toggleFav]
  );

  return (
    <RecetasContext.Provider value={value}>{children}</RecetasContext.Provider>
  );
}

RecetasProvider.propTypes = { children: PropTypes.node.isRequired };

export function useRecetas() {
  const ctx = useContext(RecetasContext);
  if (!ctx) throw new Error("useRecetas debe usarse dentro de RecetasProvider");
  return ctx;
}
