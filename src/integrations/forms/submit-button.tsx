import { Button } from "#/ui/button/button";
import type { ComponentProps, FunctionComponent } from "react";
import { useFormStatus } from "react-dom";

export const SubmitButton: FunctionComponent<Omit<ComponentProps<typeof Button>, "isLoading">> = (
  props,
) => {
  const formStatus = useFormStatus();

  return <Button {...props} isLoading={formStatus.pending} />;
};
