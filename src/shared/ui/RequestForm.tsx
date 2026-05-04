import React from "react";
import {
  REQUEST_CATEGORIES,
  type RequestCategory,
} from "@entities/request/constants";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  CircularProgress,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";

export interface RequestFormData {
  title: string;
  description: string;
  category: RequestCategory;
  status?: "open" | "in-progress" | "closed";
}

export interface RequestFormProps {
  initialData?: RequestFormData;
  onSubmit: (data: RequestFormData) => Promise<void> | void;
  onCancel: () => void;
  submitLabel?: string;
  errors?: Record<string, string>;
  isLoading?: boolean;
}

export const RequestForm = ({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = "Сохранить",
  errors = {},
  isLoading = false,
}: RequestFormProps) => {
  const [formData, setFormData] = React.useState<RequestFormData>(
    initialData || {
      title: "",
      description: "",
      category: REQUEST_CATEGORIES[0],
      status: "open",
    },
  );

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | { name?: string; value: unknown }
    >,
  ) => {
    const { name, value } = e.target as HTMLInputElement | HTMLTextAreaElement;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Stack spacing={3}>
        <TextField
          fullWidth
          id="title"
          name="title"
          label="Заголовок *"
          value={formData.title}
          onChange={handleChange}
          placeholder="Введите заголовок заявки"
          error={!!errors.title}
          helperText={errors.title}
          disabled={isLoading}
          variant="outlined"
          size="small"
        />

        <TextField
          fullWidth
          id="description"
          name="description"
          label="Описание *"
          value={formData.description}
          onChange={handleChange}
          placeholder="Введите подробное описание"
          error={!!errors.description}
          helperText={errors.description}
          disabled={isLoading}
          variant="outlined"
          multiline
          rows={5}
        />

        <FormControl fullWidth size="small">
          <InputLabel id="category-label">Категория</InputLabel>
          <Select
            labelId="category-label"
            id="category"
            name="category"
            value={formData.category}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                category: e.target.value as RequestCategory,
              }))
            }
            label="Категория"
            disabled={isLoading}
          >
            {REQUEST_CATEGORIES.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {initialData?.status && (
          <FormControl fullWidth size="small">
            <InputLabel id="status-label">Статус</InputLabel>
            <Select
              labelId="status-label"
              id="status"
              name="status"
              value={formData.status}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  status: e.target.value as "open" | "in-progress" | "closed",
                }))
              }
              label="Статус"
              disabled={isLoading}
            >
              <MenuItem value="open">Open</MenuItem>
              <MenuItem value="in-progress">In Progress</MenuItem>
              <MenuItem value="closed">Closed</MenuItem>
            </Select>
          </FormControl>
        )}

        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button
            type="submit"
            variant="contained"
            disabled={isLoading}
            startIcon={
              isLoading ? <CircularProgress size={20} /> : <SaveIcon />
            }
          >
            {isLoading ? "Загрузка..." : submitLabel}
          </Button>
          <Button
            type="button"
            variant="outlined"
            onClick={onCancel}
            disabled={isLoading}
            startIcon={<CancelIcon />}
          >
            Отмена
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};
