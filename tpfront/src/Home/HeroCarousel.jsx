// src/Home/HeroCarousel.jsx
import PropTypes from "prop-types";
import { useEffect, useMemo, useState } from "react";
import { Box, Button, Typography, CardMedia } from "@mui/material";

const FALLBACK_SLIDES = [
  {
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&auto=format&fit=crop",
    title: "Recetas increíbles",
    description: "Descubrí platos fáciles y deliciosos para todos los días.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1600&auto=format&fit=crop",
    title: "Ingredientes frescos",
    description: "Inspirate con ideas nuevas para cocinar mejor.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=1600&auto=format&fit=crop",
    title: "Tus favoritas",
    description: "Guardá tus recetas preferidas y compártelas.",
  },
];

export default function HeroCarousel({ slides, auto = true, interval = 4000, onCta }) {
  // Aseguramos un array válido
  const safeSlides = useMemo(() => {
    return Array.isArray(slides) && slides.length > 0 ? slides : FALLBACK_SLIDES;
  }, [slides]);

  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!auto || safeSlides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % safeSlides.length);
    }, interval);
    return () => clearInterval(timer);
  }, [auto, interval, safeSlides.length]);

  const current = safeSlides[index];

  return (
    <Box sx={{ position: "relative", height: { xs: 240, md: 420 }, mb: 3 }}>
      <CardMedia
        component="img"
        src={current.image}
        alt={current.title}
        sx={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 2 }}
        onError={(e) => {
          e.currentTarget.src =
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&auto=format&fit=crop";
        }}
      />

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          bgcolor: "rgba(0,0,0,0.45)",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          px: { xs: 2, md: 6 },
          borderRadius: 2,
        }}
      >
        <Typography variant="h4" fontWeight="bold" mb={1}>
          {current.title}
        </Typography>
        <Typography variant="body1" mb={2}>
          {current.description}
        </Typography>

        {onCta && (
          <Button variant="contained" onClick={onCta}>
            Ver recetas
          </Button>
        )}
      </Box>
    </Box>
  );
}

HeroCarousel.propTypes = {
  slides: PropTypes.arrayOf(
    PropTypes.shape({
      image: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string,
    })
  ),
  auto: PropTypes.bool,
  interval: PropTypes.number,
  onCta: PropTypes.func,
};
