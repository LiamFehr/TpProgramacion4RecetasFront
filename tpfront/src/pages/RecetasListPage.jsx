// src/pages/RecetasListPage.jsx
import React from "react";
import { Box, Typography, TextField } from "@mui/material";
import Grid from "@mui/material/Grid"; // Grid v2 (MUI 7)
import { useRecetas } from "../contexts/RecetasContext.jsx";
import RecetaCard from "../componentes/recetas/RecetaCard.jsx";

export default function RecetasListPage() {
  const { recetas, isLoading, error } = useRecetas();
  const [q, setQ] = React.useState("");
const skeletonKeys = ["a","b","c","d","e","f"];
  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" color="error">
          Error: {error}
        </Typography>
      </Box>
    );
  }

  const data = (recetas ?? []).filter((r) => {
    if (!q) return true;
    const t = q.toLowerCase();
    return (
      r.titulo?.toLowerCase().includes(t) ||
      r.descripcion?.toLowerCase().includes(t) ||
      r.categoria?.toLowerCase().includes(t)
    );
  });

  return (
    <Box sx={{ py: 2 }}>
      <Typography variant="h4" fontWeight={800} sx={{ mb: 2 }}>
        Recetas
      </Typography>

      <TextField
        fullWidth
        placeholder="Buscar por título, descripción o categoría…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        sx={{ mb: 3 }}
      />

     <Grid container spacing={3}>
  {isLoading
    ? skeletonKeys.map((key) => (
        <Grid key={`skeleton-${key}`} size={{ xs: 12, sm: 6, md: 4 }}>
          <Box
            sx={{
              borderRadius: 3,
              bgcolor: "#eee",
              height: 260,
            }}
          />
        </Grid>
      ))
    : data.map((receta) => (
        <Grid key={receta.id} size={{ xs: 12, sm: 6, md: 4 }}>
          <RecetaCard receta={receta} />
        </Grid>
      ))}
</Grid>
    </Box>
  );
}
