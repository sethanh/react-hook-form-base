# react-hook-form-base

A lightweight wrapper around **React Hook Form** that provides a cleaner API, reusable form components, and re-exports everything from `react-hook-form`.

> Build forms faster with less boilerplate while keeping the full power of React Hook Form.

---

## Features

- 🚀 Simple `FormBase` component
- 📦 Re-export all APIs from `react-hook-form`
- ⚡ Zero runtime dependencies (except peer dependencies)
- 🎯 Fully typed with TypeScript
- 🌳 Tree-shakable
- ♻️ Easy to extend with custom fields

---

## Installation

```bash
yarn add react-hook-form-base
```

or

```bash
npm install react-hook-form-base
```

This library has the following peer dependencies:

```bash
yarn add react react-dom react-hook-form
```

---

## Basic Usage

```tsx
import { FormBase } from "react-hook-form-base";

interface LoginForm {
  email: string;
  password: string;
}

export default function App() {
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
          <input
            {...form.register("email")}
            placeholder="Email"
          />

          <input
            {...form.register("password")}
            type="password"
            placeholder="Password"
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

## Using React Hook Form APIs

Everything from `react-hook-form` is re-exported.

Instead of

```tsx
import {
    Controller,
    useFormContext
} from "react-hook-form";
```

you can simply write

```tsx
import {
    Controller,
    useFormContext,
    useWatch,
    useController
} from "react-hook-form-base";
```

---

## FormBase Props

| Prop | Type | Description |
|------|------|-------------|
| defaultValues | DefaultValues<T> | Initial form values |
| onSubmit | (values: T) => void | Called when form is submitted |
| children | Render function | Provides form methods and submit handler |

Example

```tsx
<FormBase<UserForm>
    defaultValues={...}
    onSubmit={...}
>
    {(form, submit) => (
        ...
    )}
</FormBase>
```

---

## TypeScript Support

Fully typed using generics.

```tsx
interface UserForm {
    firstName: string;
    age: number;
}

<FormBase<UserForm>
    ...
/>
```

The `form` object is automatically inferred.

---

## Roadmap

Planned components:

- InputField
- PasswordField
- TextAreaField
- SelectField
- CheckboxField
- RadioField
- SwitchField
- DatePickerField
- UploadField

---

## Requirements

- React 18+
- React Hook Form 7+

---

## License

MIT