# react-hook-form-base

A lightweight wrapper around **React Hook Form** that provides a reusable `FormBase` component and re-exports all React Hook Form APIs.

Build scalable, type-safe forms with minimal boilerplate.

---

## Features

- 🚀 Simple `FormBase` component
- 📦 Re-export all React Hook Form APIs
- 🎯 Fully typed with TypeScript
- ⚡ Lightweight and tree-shakable
- 🔥 Works with any UI library
- ❤️ Powered by React Hook Form

---

## Installation

```bash
yarn add react-hook-form-base
```

or

```bash
npm install react-hook-form-base
```

Peer dependencies

```bash
yarn add react react-dom react-hook-form
```

---

## Quick Start

```tsx
import { FormBase, Controller } from "react-hook-form-base";

interface LoginForm {
  email: string;
  password: string;
}

export default function LoginPage() {
  return (
    <FormBase<LoginForm>
      defaultValues={{
        email: "",
        password: "",
      }}
      onSubmit={(values) => {
        console.log(values);
      }}
    >
      {(form, submit) => (
        <>
          <Controller
            control={form.control}
            name="email"
            render={({ field }) => (
              <input
                {...field}
                placeholder="Email"
              />
            )}
          />

          <Controller
            control={form.control}
            name="password"
            render={({ field }) => (
              <input
                {...field}
                type="password"
                placeholder="Password"
              />
            )}
          />

          <button onClick={submit}>
            Login
          </button>
        </>
      )}
    </FormBase>
  );
}
```

---

# Using Custom Components

`Controller` makes it easy to integrate any custom component.

```tsx
<Controller
  control={form.control}
  name="username"
  render={({ field, fieldState }) => (
    <TextField
      label="Username"
      value={field.value}
      onChange={field.onChange}
      error={fieldState.error?.message}
    />
  )}
/>
```

---

# Using Ant Design

```tsx
import { Input } from "antd";

<Controller
  control={form.control}
  name="email"
  render={({ field }) => (
    <Input
      {...field}
      placeholder="Email"
    />
  )}
/>
```

---

# Using Material UI

```tsx
import TextField from "@mui/material/TextField";

<Controller
  control={form.control}
  name="firstName"
  render={({ field, fieldState }) => (
    <TextField
      {...field}
      label="First Name"
      error={!!fieldState.error}
      helperText={fieldState.error?.message}
    />
  )}
/>
```

---

# Using React Native

```tsx
import { TextInput } from "react-native";

<Controller
  control={form.control}
  name="username"
  render={({ field }) => (
    <TextInput
      value={field.value}
      onChangeText={field.onChange}
    />
  )}
/>
```

---

# FormBase

## Props

| Property | Type | Description |
|----------|------|-------------|
| defaultValues | DefaultValues<T> | Initial values |
| onSubmit | `(values: T) => void \| Promise<void>` | Submit callback |
| children | `(form, submit) => ReactNode` | Render function |

---

# Re-exported APIs

This package re-exports everything from **react-hook-form**.

```tsx
import {
  Controller,
  useFormContext,
  useWatch,
  useController,
  useFieldArray,
  useFormState,
} from "react-hook-form-base";
```

No need to import directly from `react-hook-form`.

---

# TypeScript

Supports full generic type inference.

```tsx
interface UserForm {
  firstName: string;
  lastName: string;
  age: number;
}

<FormBase<UserForm>
  defaultValues={{
    firstName: "",
    lastName: "",
    age: 18,
  }}
  onSubmit={(values) => {
    console.log(values.age);
  }}
>
  {(form, submit) => (
    ...
  )}
</FormBase>
```

---

# Roadmap

- ✅ FormBase
- ⏳ InputField
- ⏳ SelectField
- ⏳ CheckboxField
- ⏳ RadioField
- ⏳ SwitchField
- ⏳ DatePickerField
- ⏳ UploadField

---

# Requirements

- React 18+
- React Hook Form 7+

---

# License

MIT

Made with ❤️ by Thanh Se.