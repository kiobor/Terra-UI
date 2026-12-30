import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field } from "./Field";
import { Input } from "../Input";
import { Select } from "../Select";
import { Textarea } from "../Textarea";
import { Button } from "../Button";

const meta: Meta<typeof Field> = {
  title: "Components/Field",
  component: Field,
  args: { label: "Email", children: <Input type="email" placeholder="email@example.com" /> },
};

export default meta;
type Story = StoryObj<typeof Field>;

export const Default: Story = {};

export const WithHint: Story = {
  args: { hint: "We only use it to send receipts." },
};

export const Required: Story = {
  args: { required: true },
};

export const WithError: Story = {
  args: {
    required: true,
    hint: "We only use it to send receipts.",
    error: "Enter a valid email address.",
    children: <Input type="email" defaultValue="name@" />,
  },
};

export const WithTextarea: Story = {
  args: { label: "Message", hint: "Up to 500 characters.", children: <Textarea maxLength={500} /> },
};

/** The error appears on submit, to check that it is announced at that moment. */
export const ErrorOnSubmit: Story = {
  render: () => {
    const [error, setError] = useState("");
    return (
      <form
        noValidate
        className="grid gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const email = new FormData(e.currentTarget).get("email");
          setError(email ? "" : "Enter an email address.");
        }}
      >
        <Field label="Email" required error={error}>
          <Input type="email" name="email" />
        </Field>
        <Button type="submit">Send</Button>
      </form>
    );
  },
};

const checks = {
  email: (value: string) =>
    /^\S+@\S+\.\S+$/.test(value) ? "" : "Enter an email address, like name@example.com.",
  plan: (value: string) => (value ? "" : "Choose a plan."),
  message: (value: string) => (value.trim() ? "" : "Write a message."),
};
type FieldName = keyof typeof checks;
const fieldNames = Object.keys(checks) as FieldName[];

/**
 * On submit, focus moves to the first field to fix. Each error disappears as soon as its value is
 * correct, and never appears while typing.
 */
export const SeveralErrors: Story = {
  render: () => {
    const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
    return (
      <form
        noValidate
        className="grid gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const data = new FormData(form);
          const next = Object.fromEntries(
            fieldNames.map((name) => [name, checks[name](String(data.get(name)))]),
          );
          setErrors(next);
          const first = fieldNames.find((name) => next[name]);
          // Come in Menu: Firefox passa gli stati ARIA in ritardo, il focus deve arrivare dopo.
          if (first) {
            setTimeout(() => (form.elements.namedItem(first) as HTMLElement | null)?.focus(), 50);
          }
        }}
        onChange={(e) => {
          const { name, value } = e.target as unknown as { name: FieldName; value: string };
          if (errors[name] && !checks[name](value)) setErrors({ ...errors, [name]: "" });
        }}
      >
        <Field label="Email" required error={errors.email}>
          <Input type="email" name="email" />
        </Field>
        <Field label="Plan" required error={errors.plan}>
          <Select name="plan" defaultValue="">
            <option value="">Select a plan</option>
            <option value="free">Free</option>
            <option value="team">Team</option>
          </Select>
        </Field>
        <Field label="Message" required error={errors.message}>
          <Textarea name="message" />
        </Field>
        <Button type="submit">Send</Button>
      </form>
    );
  },
};
