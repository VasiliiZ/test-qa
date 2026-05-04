import { useNavigate } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";
import ListAltIcon from "@mui/icons-material/ListAlt";

export const Home = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
        textAlign: "center",
        gap: 3,
      }}
    >
      <Typography variant="h3" component="h1" sx={{ fontWeight: "bold" }}>
        Управление заявками
      </Typography>

      <Typography variant="h6" color="textSecondary" sx={{ maxWidth: 500 }}>
        Система для создания, просмотра и управления заявками. Начните работу
        прямо сейчас.
      </Typography>

      <Button
        variant="contained"
        size="large"
        startIcon={<ListAltIcon />}
        onClick={() => navigate("/requests")}
        sx={{
          mt: 2,
          px: 4,
          py: 1.5,
          fontSize: "1.1rem",
        }}
      >
        Перейти к заявкам
      </Button>
    </Box>
  );
};
