import { useMutation } from "@tanstack/react-query";
import { useState, type ComponentProps, type FunctionComponent } from "react";
import { pushTodoMutationOptions } from "./options-factories";
import * as v from "valibot";
import { pushTodoSchema } from "./data-access";
import { decodeSchema } from "#/integrations/forms/validation";

export const CreateTodoForm: FunctionComponent = () => {
  const mutation = useMutation(pushTodoMutationOptions());

  const [idCounter, setIdCounter] = useState(0);

  const onSubmit: ComponentProps<"form">["onSubmit"] = (event) => {
    event.preventDefault();
    setIdCounter((current) => current + 1);

    const formData = new FormData(event.currentTarget);
    const result = v.safeParse(decodeSchema(pushTodoSchema), formData);

    if (!result.success) {
      return;
    }

    mutation.mutate(result.output);
  };

  return (
    <div>
      <form onSubmit={onSubmit}>
        <input type="hidden" name="id" value={idCounter} />
        <label>
          New todo
          <input name="text" />
        </label>
      </form>
    </div>
  );
};
