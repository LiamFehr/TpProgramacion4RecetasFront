// src/pages/RecetasDetallePage.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Stack,
  Typography,
  Chip,
  IconButton,
  Divider,
  Skeleton,
  Button,
  Alert,
} from "@mui/material";
import { Favorite, AccessTime, People } from "@mui/icons-material";
import { useRecetas } from "../contexts/RecetasContext.jsx";

export default function RecetasDetallePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isLoading, error, getRecetaById, favoritos, toggleFav } = useRecetas();

  if (isLoading) {
    return (
      <Box sx={{ p: 3 }}>
        <Skeleton variant="rectangular" height={320} sx={{ borderRadius: 2, mb: 2 }} />
        <Skeleton height={48} width="60%" />
        <Skeleton height={24} width="40%" />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          Ocurrió un error al cargar la receta: {error}
        </Alert>
        <Button variant="contained" onClick={() => navigate("/recetas")}>
          Volver al listado
        </Button>
      </Box>
    );
  }

  const receta = getRecetaById(id);
  if (!receta) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Receta no encontrada</Typography>
        <Button variant="contained" onClick={() => navigate("/recetas")}>
          Volver al listado
        </Button>
      </Box>
    );
  }

  const isFav = favoritos.includes(receta.id);

  // Helper: renderiza ingrediente robusto
  const renderIngrediente = (ing) => {
    if (typeof ing === "string") return ing;
    if (ing && typeof ing === "object") {
      const { cantidad, unidad, nombre } = ing;
      // Construye "200 g - Harina", evitando undefined
      const left = [cantidad, unidad].filter(Boolean).join(" ");
      const right = nombre ?? "";
      return [left, right].filter(Boolean).join(" - ");
    }
    return String(ing);
  };

  return (
    <Box sx={{ px: { xs: 2, md: 3 }, py: 3 }}>
      <Button variant="text" onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        ← Volver
      </Button>

      {/* Imagen 16:9 consistente */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          pt: "56.25%", // 16:9
          bgcolor: "#eee",
          borderRadius: 2,
          overflow: "hidden",
          mb: 2,
        }}
      >
        <Box
          component="img"
          src={receta.imagen}
          alt={receta.titulo}
          loading="eager"
          decoding="async"
          onError={(e) => {
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&auto=format&fit=crop";
          }}
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
        <IconButton
          onClick={() => toggleFav(receta.id)}
          sx={{ position: "absolute", top: 12, right: 12, bgcolor: "rgba(255,255,255,.85)" }}
          color={isFav ? "error" : "default"}
          aria-label="Agregar a favoritos"
        >
          <Favorite />
        </IconButton>
      </Box>

      <Stack spacing={1} sx={{ mb: 2 }}>
        <Typography variant="h4" fontWeight={800}>{receta.titulo}</Typography>
        <Typography variant="body1" color="text.secondary">{receta.descripcion}</Typography>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, flexWrap: "wrap" }}>
          <Chip icon={<AccessTime />} label={`${receta.tiempoPreparacion} min`} />
          {receta.dificultad && <Chip label={receta.dificultad} />}
          {receta.porciones && <Chip icon={<People />} label={`${receta.porciones} porciones`} />}
          {receta.categoria && <Chip label={receta.categoria} variant="outlined" />}
        </Stack>
      </Stack>

      <Divider sx={{ my: 2 }} />

      <Stack direction={{ xs: "column", md: "row" }} spacing={4}>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h6" gutterBottom>📝 Ingredientes</Typography>
          <Stack component="ul" sx={{ pl: 3 }} spacing={0.5}>
            {(receta.ingredientes ?? []).map((ing, idx) => {
              const keyBase =
                typeof ing === "string"
                  ? ing
                  : `${ing.nombre ?? ""}-${ing.cantidad ?? ""}-${ing.unidad ?? ""}`;
              return (
                <li key={`${receta.id}-ing-${keyBase}-${idx}`}>
                  <Typography variant="body1">{renderIngrediente(ing)}</Typography>
                </li>
              );
            })}
          </Stack>
        </Box>

        <Box sx={{ flex: 2 }}>
          <Typography variant="h6" gutterBottom>👨‍🍳 Preparación</Typography>
          <Stack component="ol" sx={{ pl: 3 }} spacing={0.75}>
            {(receta.pasos ?? []).map((p, idx) => {
              const texto = typeof p === "string" ? p : String(p);
              return (
                <li key={`${receta.id}-paso-${idx}`}>
                  <Typography variant="body1">{texto}</Typography>
                </li>
              );
            })}
          </Stack>
        </Box>
      </Stack>
    </Box>
  );
}
