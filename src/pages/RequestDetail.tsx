import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useRequestsStore } from "@shared/store/requestsStore";
import { EditRequestModal } from "@shared/ui/EditRequestModal";
import type { Request } from "@entities/request/types";
import {
  Container,
  Button,
  Stack,
  Typography,
  Paper,
  Chip,
  Box,
  Divider,
  Alert,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const STATUS_COLOR_MAP: Record<
  string,
  "error" | "warning" | "success" | "info"
> = {
  open: "error",
  "in-progress": "warning",
  closed: "success",
};

export const RequestDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const getRequestById = useRequestsStore((state) => state.getRequestById);
  const deleteRequest = useRequestsStore((state) => state.deleteRequest);
  const updateRequest = useRequestsStore((state) => state.updateRequest);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const request = id ? getRequestById(id) : null;

  if (!request) {
    return (
      <Container maxWidth="sm">
        <Stack spacing={3} sx={{ py: 4 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/requests")}
            variant="text"
            sx={{ alignSelf: "flex-start" }}
          >
            Назад к заявкам
          </Button>
          <Typography variant="h5" color="textSecondary">
            Заявка не найдена
          </Typography>
        </Stack>
      </Container>
    );
  }

  const handleDelete = async () => {
    if (window.confirm("Вы уверены, что хотите удалить эту заявку?")) {
      setIsDeleting(true);
      setError(null);
      try {
        await deleteRequest(request.id);
        navigate("/requests");
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Ошибка при удалении";
        setError(message);
        setIsDeleting(false);
      }
    }
  };

  const handleSaveEdit = async (
    updates: Partial<Omit<Request, "id" | "createdAt">>,
  ) => {
    try {
      await updateRequest(request.id, updates);
      setIsEditModalOpen(false);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Ошибка при обновлении";
      setError(message);
    }
  };

  return (
    <Container maxWidth="md">
      <Stack spacing={3} sx={{ py: 4 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/requests")}
          variant="text"
          sx={{ alignSelf: "flex-start" }}
          disabled={isDeleting}
        >
          Назад к заявкам
        </Button>

        {error && (
          <Alert severity="error" onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        <Paper elevation={2} sx={{ p: 3 }}>
          <Stack spacing={3}>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="flex-start"
            >
              <Stack spacing={1} flex={1}>
                <Typography
                  variant="h4"
                  fontWeight="bold"
                  sx={{
                    overflow: "hidden",
                    overflowWrap: "break-word",
                    wordBreak: "break-word",
                  }}
                >
                  {request.title}
                </Typography>
                <Chip
                  label={request.status}
                  color={STATUS_COLOR_MAP[request.status] || "default"}
                  size="small"
                  sx={{ width: "fit-content" }}
                />
              </Stack>
              <Stack direction="row" spacing={1}>
                <Button
                  variant="contained"
                  startIcon={<EditIcon />}
                  onClick={() => setIsEditModalOpen(true)}
                  disabled={isDeleting}
                >
                  Редактировать
                </Button>
                <Button
                  variant="contained"
                  color="error"
                  startIcon={<DeleteIcon />}
                  onClick={handleDelete}
                  disabled={isDeleting}
                >
                  Удалить
                </Button>
              </Stack>
            </Box>

            <Divider />

            <Stack spacing={2}>
              <Stack spacing={0.5}>
                <Typography
                  variant="subtitle2"
                  color="textSecondary"
                  fontWeight={600}
                >
                  ID:
                </Typography>
                <Typography variant="body2">{request.id}</Typography>
              </Stack>

              <Stack spacing={0.5}>
                <Typography
                  variant="subtitle2"
                  color="textSecondary"
                  fontWeight={600}
                >
                  Категория:
                </Typography>
                <Typography variant="body2">{request.category}</Typography>
              </Stack>

              <Stack spacing={0.5}>
                <Typography
                  variant="subtitle2"
                  color="textSecondary"
                  fontWeight={600}
                >
                  Дата создания:
                </Typography>
                <Typography variant="body2">
                  {request.createdAt.toLocaleDateString("ru-RU")}
                </Typography>
              </Stack>
            </Stack>

            <Divider />

            <Stack spacing={1}>
              <Typography variant="h6" fontWeight="bold">
                Описание
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  whiteSpace: "pre-wrap",
                  overflow: "hidden",
                  overflowWrap: "break-word",
                  wordBreak: "break-word",
                }}
              >
                {request.description}
              </Typography>
            </Stack>
          </Stack>
        </Paper>
      </Stack>

      {isEditModalOpen && (
        <EditRequestModal
          request={request}
          onClose={() => setIsEditModalOpen(false)}
          onSave={handleSaveEdit}
        />
      )}
    </Container>
  );
};
