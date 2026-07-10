import React from "react";
import {
  DefaultValues,
  FieldValues,
  FormProvider,
  useForm,
  UseFormReturn,
} from "react-hook-form";

export interface FormBaseProps<T extends FieldValues = FieldValues> {
  defaultValues?: DefaultValues<T>;

  onSubmit: (values: T) => void | Promise<void>;

  children: (
    form: UseFormReturn<T>,
    submit: () => void
  ) => React.ReactNode;
}

function FormInner<T extends FieldValues>({
  defaultValues,
  onSubmit,
  children,
}: FormBaseProps<T>) {
  const form = useForm<T>({
    defaultValues,
  });

  const submit = form.handleSubmit(onSubmit);

  return (
    <FormProvider {...form}>
      {children(form, submit)}
    </FormProvider>
  );
}

export const FormBase = FormInner;