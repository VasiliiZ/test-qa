import type { RequestFormData } from "@shared/ui/RequestForm";

export const useRequestFormValidation = () => {
  const validate = (data: RequestFormData): Record<string, string> => {
    const errors: Record<string, string> = {};

    if (!data.title || data.title.trim().length === 0) {
      errors.title = "Заголовок обязателен";
    } else if (data.title.trim().length < 3) {
      errors.title = "Заголовок должен содержать не менее 3 символов";
    } else if (data.title.trim().length > 100) {
      errors.title = "Заголовок не должен превышать 100 символов";
    }

    if (!data.description || data.description.trim().length === 0) {
      errors.description = "Описание обязательно";
    } else if (data.description.trim().length < 10) {
      errors.description = "Описание должно содержать не менее 10 символов";
    } else if (data.description.trim().length > 2000) {
      errors.description = "Описание не должно превышать 2000 символов";
    }

    return errors;
  };

  const isValid = (data: RequestFormData): boolean => {
    return Object.keys(validate(data)).length === 0;
  };

  return { validate, isValid };
};
