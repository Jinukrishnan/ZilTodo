import { useState, useCallback } from 'react';
import { ValidationError } from '../types/Todo';

export const useValidation = () => {
  const [errors, setErrors] = useState<ValidationError[]>([]);

  const validateField = useCallback((field: string, value: string): boolean => {
    let isValid = true;
    const newErrors = errors.filter(error => error.field !== field);

    if (field === 'text') {
      if (!value.trim()) {
        newErrors.push({ field, message: 'Task cannot be empty' });
        isValid = false;
      } else if (value.length > 100) {
        newErrors.push({ field, message: 'Task must be less than 100 characters' });
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  }, [errors]);

  const validateForm = useCallback((formData: Record<string, string>): boolean => {
    let isValid = true;
    const newErrors: ValidationError[] = [];

    Object.entries(formData).forEach(([field, value]) => {
      if (field === 'text') {
        if (!value.trim()) {
          newErrors.push({ field, message: 'Task cannot be empty' });
          isValid = false;
        } else if (value.length > 100) {
          newErrors.push({ field, message: 'Task must be less than 100 characters' });
          isValid = false;
        }
      }
    });

    setErrors(newErrors);
    return isValid;
  }, []);

  const clearError = useCallback((field: string) => {
    setErrors(prev => prev.filter(error => error.field !== field));
  }, []);

  const getFieldError = useCallback((field: string): string | undefined => {
    return errors.find(error => error.field === field)?.message;
  }, [errors]);

  const hasErrors = errors.length > 0;

  return {
    errors,
    validateField,
    validateForm,
    clearError,
    getFieldError,
    hasErrors,
    setErrors
  };
};
