// src/Home/CategoryChips.jsx
import PropTypes from "prop-types";
import { useMemo } from "react";
import { Stack, Chip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useRecetas } from "../contexts/RecetasContext.jsx";

export default function CategoryChips({ categories, onPick }) {
  const navigate = useNavigate();
  const { recetas } = useRecetas();

  // Lista segura de categorías: props -> derivadas del context -> fallback
  const list = useMemo(() => {
    if (Array.isArray(categories) && categories.length) return categories;

    const set = new Set();
    if (Array.isArray(recetas)) {
      recetas.forEach((r) => {
        if (r?.categoria) set.add(r.categoria);
      });
    }

    const derived = [...set];
    if (derived.length) return derived;

    // Fallback de cortesía por si no hay datos aún
    return ["Todas", "Pasta", "Ensaladas", "Postres"];
  }, [categories, recetas]);

  const handleClick = (cat) => {
    if (onPick) onPick(cat);
    else navigate(`/recetas?cat=${encodeURIComponent(cat)}`);
  };

  return (
    <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
      {list.map((cat) => (
        <Chip
          key={`cat-${cat}`}
          label={cat}
          clickable
          variant="outlined"
          onClick={() => handleClick(cat)}
          sx={{ mb: 1 }}
        />
      ))}
    </Stack>
  );
}

CategoryChips.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string),
  onPick: PropTypes.func,
};
