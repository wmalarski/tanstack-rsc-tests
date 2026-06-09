"use client";

import { useMutation } from "@tanstack/react-query";
import { type ComponentProps, type FunctionComponent } from "react";
import { removeTodoMutationOptions } from "./options-factories";
import * as v from "valibot";
import { removeTodoSchema } from "./data-access";
import { transformFormData } from "#/integrations/forms/validation";
import { SubmitButton } from "#/integrations/forms/submit-button";

type RemoveTodoFormProps = {
  todoId: string;
};

export const RemoveTodoForm: FunctionComponent<RemoveTodoFormProps> = ({ todoId }) => {
  const mutation = useMutation(removeTodoMutationOptions());

  const onSubmit: ComponentProps<"form">["action"] = async (formData) => {
    const result = v.safeParse(transformFormData(removeTodoSchema), formData);

    if (!result.success) {
      return;
    }

    try {
      await mutation.mutateAsync(result.output);
    } catch (error) {
      console.log("hello", error);
    }
  };

  return (
    <form action={onSubmit}>
      <input type="hidden" name="id" value={todoId} />
      <SubmitButton>Remove</SubmitButton>
    </form>
  );
};
