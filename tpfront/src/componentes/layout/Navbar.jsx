import { AppBar, Toolbar, Typography, Button, Stack, Container } from "@mui/material";
import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <AppBar position="sticky" color="inherit" elevation={0}
      sx={{ borderBottom: "1px solid", borderColor: "divider", backdropFilter: "saturate(180%) blur(6px)" }}>
      <Container maxWidth="lg">
        <Toolbar sx={{ px: 0, minHeight: 68 }}>
          <Typography variant="h6" fontWeight={900} sx={{ letterSpacing: .3, mr: "auto" }}>
            🍽️ Recetas <span style={{ color: "#7c4dff" }}>App</span>
          </Typography>
          <Stack direction="row" spacing={1.5}>
            <Button component={Link} to="/" color="primary">Inicio</Button>
            <Button component={Link} to="/recetas" variant="contained">Recetas</Button>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
