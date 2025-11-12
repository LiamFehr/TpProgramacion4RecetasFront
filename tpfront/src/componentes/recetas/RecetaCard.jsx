import PropTypes from "prop-types";
import {
  Card, CardContent, CardActions, Button, Typography, Chip, Stack, Box, CardActionArea
} from "@mui/material";
import { AccessTime, People } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function RecetaCard({ receta }) {
  const navigate = useNavigate();

  return (
    <Card 
      sx={{ 
        height: "100%", 
        display: "flex", 
        flexDirection: "column", 
        borderRadius: 3, 
        overflow: "hidden",
        border: "2px dotted transparent",
        transition: "transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease",
        "&:hover": {
          transform: "translateY(-8px) scale(1.02)",
          borderColor: "#E5E6F1",
          boxShadow: "0 8px 20px rgba(0, 0, 0, 0.25)",
          cursor: "pointer"
        }
      }}
    >
      <CardActionArea onClick={() => navigate(`/recetas/${receta.id}`)}>
        <Box sx={{ position: "relative", width: "100%", pt: "56.25%", bgcolor: "#eee" }}>
          <Box
            component="img"
            src={receta.imagen}
            alt={receta.titulo}
            loading="lazy"
            onError={(e) => { e.currentTarget.src =
              "https://images.unsplash.com/photo-1498575207490-3e4a3c4b5de1?w=1200&auto=format&fit=crop"; }}
            sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
        </Box>
      </CardActionArea>

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" gutterBottom noWrap title={receta.titulo} sx={{ fontWeight: 700 }}>
          {receta.titulo}
        </Typography>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ flexWrap: "wrap" }}>
          <Chip icon={<AccessTime />} label={`${receta.tiempoPreparacion} min`} size="small" />
          <Chip icon={<People />} label={`${receta.porciones} porciones`} size="small" />
          {receta.dificultad && <Chip label={receta.dificultad} size="small" />}
        </Stack>
      </CardContent>

      <CardActions sx={{ p: 2, pt: 0 }}>
        <Button fullWidth variant="contained" onClick={() => navigate(`/recetas/${receta.id}`)}>
          Ver receta
        </Button>
      </CardActions>
    </Card>
  );
}

RecetaCard.propTypes = {
  receta: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    titulo: PropTypes.string.isRequired,
    descripcion: PropTypes.string,
    imagen: PropTypes.string,
    tiempoPreparacion: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    dificultad: PropTypes.string,
    porciones: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    categoria: PropTypes.string,
  }).isRequired,
};