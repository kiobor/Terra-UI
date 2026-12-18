import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field } from "./Field";
import { Input } from "../Input";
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
    children: <Input type="email" variant="error" defaultValue="name@" />,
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
          <Input type="email" name="email" variant={error ? "error" : "default"} />
        </Field>
        <Button type="submit">Send</Button>
      </form>
    );
  },
};
