import { useMutation } from "@tanstack/react-query";
import { useState, type ComponentProps, type FunctionComponent } from "react";
import { pushTodoMutationOptions } from "./options-factories";
import * as v from "valibot";
import { pushTodoSchema } from "./data-access";
import { transformFormData } from "#/integrations/forms/validation";
import { SubmitButton } from "#/integrations/forms/submit-button";

export const CreateTodoForm: FunctionComponent = () => {
  const mutation = useMutation(pushTodoMutationOptions());

  const [idCounter, setIdCounter] = useState(() => crypto.randomUUID());

  const onSubmit: ComponentProps<"form">["action"] = async (formData) => {
    setIdCounter(crypto.randomUUID());

    const result = v.safeParse(transformFormData(pushTodoSchema), formData);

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
      <input type="hidden" name="id" value={idCounter} />
      <label>
        New todo
        <input name="text" />
      </label>
      <SubmitButton>Submit</SubmitButton>
    </form>
  );
};
