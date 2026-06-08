import { useMutation } from "@tanstack/react-query";
import { useRef, type ComponentProps, type FunctionComponent } from "react";
import { pushTodoMutationOptions } from "./options-factories";

export const CreateTodoForm: FunctionComponent = () => {
  const mutation = useMutation(pushTodoMutationOptions());

  const counterRef = useRef(0);

  const onSubmit: ComponentProps<"form">["onSubmit"] = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    mutation.mutate({
      id: String(counterRef.current++),
      text: formData.get("text") as string,
    });
  };

  return (
    <div>
      <form onSubmit={onSubmit}>
        <label>
          New todo
          <input name="text" />
        </label>
      </form>
    </div>
  );
};
