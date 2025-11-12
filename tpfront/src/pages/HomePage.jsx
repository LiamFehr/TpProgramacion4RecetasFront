// src/pages/HomePage.jsx
import React, { useMemo } from "react";
import { Box, Container, Typography, Stack, Button, Divider } from "@mui/material";
import { useNavigate } from "react-router-dom";
import HeroCarousel from "../Home/HeroCarousel.jsx";
import CategoryChips from "../Home/CategoryChips.jsx";
import Grid from "@mui/material/Grid";
import RecetaCard from "../componentes/recetas/RecetaCard.jsx";
import { useRecetas } from "../contexts/RecetasContext.jsx";

export default function HomePage() {
  const navigate = useNavigate();
  const { recetas, isLoading } = useRecetas();

  // Slides para el Hero (imagen, título, descripción)
  const heroSlides = useMemo(() => {
    if (!Array.isArray(recetas)) return [];
    return recetas.slice(0, 3).map((r) => ({
      image: r.imagen,
      title: r.titulo,
      description: r.descripcion,
    }));
  }, [recetas]);

  // 3 destacadas
  const destacadas = useMemo(() => (Array.isArray(recetas) ? recetas.slice(0, 3) : []), [recetas]);

  // Keys estables para skeletons (no usar index)
  const skeletonKeys = useMemo(() => ["skel-a", "skel-b", "skel-c"], []);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Hero con slides */}
      <HeroCarousel slides={heroSlides} onCta={() => navigate("/recetas")} />

      <Divider sx={{ my: 4 }} />

      {/* Categorías */}
      <Typography variant="h5" fontWeight={700} sx={{ mb: 2 }}>
        Explorar por categoría
      </Typography>
      <CategoryChips />

      <Divider sx={{ my: 4 }} />

      {/* Destacadas */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h5" fontWeight={800}>Recetas destacadas ⭐</Typography>
        <Button variant="text" onClick={() => navigate("/recetas")}>Ver todas →</Button>
      </Stack>

      <Grid container spacing={3}>
        {isLoading
          ? skeletonKeys.map((key) => (
              <Grid key={key} size={{ xs: 12, md: 4 }}>
                <Box sx={{ borderRadius: 3, bgcolor: "#eee", height: 260 }} />
              </Grid>
            ))
          : destacadas.map((r) => (
              <Grid key={`home-card-${r.id}`} size={{ xs: 12, md: 4 }}>
                <RecetaCard receta={r} />
              </Grid>
            ))}
      </Grid>

      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button variant="contained" size="large" onClick={() => navigate("/recetas")}>
          Ver todas las recetas 🍽️
        </Button>
      </Box>
    </Container>
  );
}
