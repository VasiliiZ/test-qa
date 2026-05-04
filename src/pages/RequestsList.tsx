import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useRequestsStore } from "@shared/store/requestsStore";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
  Container,
  CircularProgress,
  Alert,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

const STATUS_COLOR_MAP: Record<
  string,
  "error" | "warning" | "success" | "info"
> = {
  open: "error",
  "in-progress": "warning",
  closed: "success",
};

export const RequestsList = () => {
  const navigate = useNavigate();
  const requests = useRequestsStore((state) => state.requests);
  const fetchRequests = useRequestsStore((state) => state.fetchRequests);
  const isLoading = useRequestsStore((state) => state.isLoading);
  const error = useRequestsStore((state) => state.error);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleCreateRequest = () => {
    navigate("/requests/new");
  };

  const handleRequestClick = (id: string) => {
    navigate(`/requests/${id}`);
  };

  if (error) {
    return (
      <Container maxWidth="md">
        <Stack spacing={3} sx={{ py: 4 }}>
          <Alert severity="error">Ошибка загрузки заявок: {error}</Alert>
          <Button variant="contained" onClick={() => fetchRequests()}>
            Повторить
          </Button>
        </Stack>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <Stack spacing={3} sx={{ py: 4 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="h4" component="h1" fontWeight="bold">
            Заявки
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleCreateRequest}
            disabled={isLoading}
          >
            Создать заявку
          </Button>
        </Stack>

        {isLoading && requests.length === 0 ? (
          <Box
            sx={{
              py: 8,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <CircularProgress />
          </Box>
        ) : requests.length === 0 ? (
          <Box
            sx={{
              py: 8,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Typography variant="h6" color="textSecondary">
              Нет заявок
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Создайте новую заявку, чтобы начать
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={2}>
            {requests.map((request) => (
              <Grid item xs={12} sm={6} md={4} key={request.id}>
                <Card
                  onClick={() => handleRequestClick(request.id)}
                  sx={{
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    "&:hover": {
                      boxShadow: 4,
                      transform: "translateY(-4px)",
                    },
                  }}
                >
                  <CardContent
                    sx={{
                      flexGrow: 1,
                      display: "flex",
                      flexDirection: "column",
                      height: "100%",
                    }}
                  >
                    <Stack spacing={2} sx={{ flexGrow: 1 }}>
                      <Typography
                        variant="h6"
                        fontWeight="600"
                        sx={{
                          overflow: "hidden",
                          overflowWrap: "break-word",
                          wordBreak: "break-word",
                        }}
                      >
                        {request.title}
                      </Typography>
                    </Stack>
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                      justifyContent="space-between"
                      sx={{ mt: 2 }}
                    >
                      <Typography variant="caption" color="textSecondary">
                        {new Date(request.createdAt).toLocaleDateString(
                          "ru-RU",
                        )}
                      </Typography>
                      <Chip
                        label={request.status}
                        color={STATUS_COLOR_MAP[request.status] || "default"}
                        size="small"
                      />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Stack>
    </Container>
  );
};
