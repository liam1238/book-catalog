import { Outlet, Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  Button,
} from "@mui/material";

export default function AppLayout() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* Header */}
      <AppBar position="static" sx={{ bgcolor: "primary.main" }}>
        <Toolbar>
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              flexGrow: 1,
              color: "inherit",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            Book Catalog
          </Typography>
          <Button component={Link} to="/" color="inherit">
            Home
          </Button>
        </Toolbar>
      </AppBar>

      {/* Main content */}
      <Container sx={{ flex: 1, py: 4 }}>
        <Outlet /> {/*  Outlet is where the child routes will render */}
      </Container>

      {/* Footer */}
      <Box
        component="footer"
        sx={{ textAlign: "center", py: 2, borderTop: "1px solid #ddd" }}
      >
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} Book Catalog
        </Typography>
      </Box>
    </Box>
  );
}
