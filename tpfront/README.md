# 🍽️ TP Front – App de Recetas (React + Vite + MUI)

Trabajo Práctico – UTN TUP 2025  
Frontend realizado con **React 19**, **Vite 7** y **Material UI 7**, cumpliendo: listado de recetas, detalle, búsqueda, filtros, favoritos y navegación.

## 🎯 Objetivos (según consigna)
- Listado de recetas en tarjetas (imagen, título, resumen)
- Detalle de receta (ingredientes, pasos, tiempo, dificultad)
- Búsqueda por texto y filtros combinables (dificultad, tiempo, categoría)
- Favoritos con persistencia local (LocalStorage)
- Navegación entre vistas (Home, Detalle, Favoritos)
- Diseño responsive + hover en cards

## 🧰 Stack y librerías
- React 19 (`react`, `react-dom`)
- React Router DOM 7 (navegación)
- Vite 7 (bundler)
- Material UI 7 (`@mui/material`, `@mui/icons-material`)
- Emotion (`@emotion/react`, `@emotion/styled`) para estilos con MUI
- Roboto (`@fontsource/roboto`)
- PropTypes (validación de props en componentes)
- ESLint 9 (estático)

## 🗂️ Estructura sugerida
src/
components/
RecipeCard/
RecipeCard.jsx
RecipeCard.styles.jsx # estilos con MUI/Emotion o .module.css si preferís
SearchBar/
SearchBar.jsx
Filters/
Filters.jsx
Navbar/
Navbar.jsx
pages/
Home.jsx # listado + búsqueda + filtros
Detail.jsx # vista de detalle por id
Favorites.jsx # recetas favoritas
services/
api.js # axios/fetch; baseURL de VITE_API_BASE_URL si integra backend
recipes.js # getRecipes, getRecipeById, etc.
hooks/
useFavorites.js # manejo de favoritos en localStorage
styles/
globals.css
App.jsx
main.jsx
router.jsx # si separás la config de rutas


## 🔠 Tipografía
En `main.jsx` o en tu layout global:
```js
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';


🎨 Estilos y hover (MUI + Emotion)

Ejemplo de card con hover suave:

jsx
Copy
import { Card, CardActionArea, CardContent, CardMedia, Typography } from '@mui/material';
import { styled } from '@emotion/styled';

const HoverCard = styled(Card)({
  transition: 'transform .2s ease, box-shadow .2s ease',
  boxShadow: '0 2px 10px rgba(0,0,0,.08)',
  '&:hover': {
    transform: 'translateY(-4px) scale(1.01)',
    boxShadow: '0 12px 28px rgba(0,0,0,.12)',
  },
});

export default function RecipeCard({ image, title, subtitle, onClick }) {
  return (
    <HoverCard>
      <CardActionArea onClick={onClick}>
        <CardMedia component="img" height="160" image={image} alt={title} />
        <CardContent>
          <Typography variant="h6">{title}</Typography>
          <Typography variant="body2" color="text.secondary">{subtitle}</Typography>
        </CardContent>
      </CardActionArea>
    </HoverCard>
  );
}

🧭 Rutas
/ → Home (listado + búsqueda + filtros)
/receta/:id → Detalle
/favoritos → Favoritos
React Router DOM 7 (ejemplo):

jsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Detail from './pages/Detail.jsx';
import Favorites from './pages/Favorites.jsx';

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/receta/:id', element: <Detail /> },
  { path: '/favoritos', element: <Favorites /> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}


⭐ Favoritos en localStorage
Clave sugerida: favoriteRecipes.

js
export function getFavorites() {
  return JSON.parse(localStorage.getItem('favoriteRecipes') || '[]');
}
export function toggleFavorite(id) {
  const favs = new Set(getFavorites());
  favs.has(id) ? favs.delete(id) : favs.add(id);
  localStorage.setItem('favoriteRecipes', JSON.stringify([...favs]));
}

🔌 Integración backend (opcional)

Si usás tu API de FastAPI:

Crear .env en la raíz:
VITE_API_BASE_URL=http://127.0.0.1:8000
services/api.js:

js
export const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';
services/recipes.js (ejemplo con fetch):

js
import { BASE_URL } from './api';
export async function getRecipes() {
  const res = await fetch(`${BASE_URL}/recetas`);
  if (!res.ok) throw new Error('Error al cargar recetas');
  return res.json();
}

🚀 Instalación y ejecución

Requiere Node 20+ (por Vite 7 y algunas devDeps).

bash
npm install
npm run dev
Dev server: http://localhost:5173
Build y preview:

bash
npm run build
npm run preview

✅ Checklist de entrega
 Listado con imagen y hover
 Detalle
 Búsqueda por texto
 Filtros combinables
 Favoritos persistentes
 Navegación funcional
 Diseño responsive
 Código modular y prolijo

👤 Autor
Alumno: Liam F.
Cátedra: UTN TUP 2025 – Frontend (React)