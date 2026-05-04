import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRequestsStore } from "@shared/store/requestsStore";
import { RequestForm, type RequestFormData } from "@shared/ui/RequestForm";
import { useRequestFormValidation } from "@shared/hooks";
import { Container, Button, Stack, Typography, Alert } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export const CreateRequest = () => {
  const navigate = useNavigate();
  const addRequest = useRequestsStore((state) => state.addRequest);
  const { validate } = useRequestFormValidation();

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: RequestFormData) => {
    const validationErrors = validate(data);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      await addRequest({
        title: data.title,
        description: data.description,
        category: data.category,
      });
      navigate("/requests");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Ошибка при создании заявки";
      setErrors({ submit: message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Stack spacing={3} sx={{ py: 4 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/requests")}
          variant="text"
          sx={{ alignSelf: "flex-start" }}
          disabled={isLoading}
        >
          Назад к заявкам
        </Button>

        <Typography variant="h4" component="h1" fontWeight="bold">
          Создать новую заявку
        </Typography>

        {errors.submit && <Alert severity="error">{errors.submit}</Alert>}

        <RequestForm
          onSubmit={handleSubmit}
          onCancel={() => navigate("/requests")}
          submitLabel="Создать заявку"
          errors={errors}
          isLoading={isLoading}
        />
      </Stack>
    </Container>
  );
};
