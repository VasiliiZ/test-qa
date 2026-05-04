import { useState } from "react";
import type { Request } from "@entities/request/types";
import { RequestForm, type RequestFormData } from "./RequestForm";
import { useRequestFormValidation } from "@shared/hooks";
import { Dialog, DialogTitle, DialogContent, Alert } from "@mui/material";

interface EditRequestModalProps {
  request: Request;
  onClose: () => void;
  onSave: (
    updates: Partial<Omit<Request, "id" | "createdAt">>,
  ) => Promise<void> | void;
}

export const EditRequestModal = ({
  request,
  onClose,
  onSave,
}: EditRequestModalProps) => {
  const { validate } = useRequestFormValidation();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: RequestFormData) => {
    const validationErrors = validate(data);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    setErrors({});
    setError(null);

    try {
      await onSave({
        title: data.title,
        description: data.description,
        category: data.category,
        status: data.status || "open",
      });
      onClose();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Ошибка при сохранении";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const initialData: RequestFormData = {
    title: request.title,
    description: request.description,
    category: request.category,
    status: request.status,
  };

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Редактировать заявку</DialogTitle>
      <DialogContent sx={{ pt: 3 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <RequestForm
          initialData={initialData}
          onSubmit={handleSubmit}
          onCancel={onClose}
          submitLabel="Сохранить"
          errors={errors}
          isLoading={isLoading}
        />
      </DialogContent>
    </Dialog>
  );
};
