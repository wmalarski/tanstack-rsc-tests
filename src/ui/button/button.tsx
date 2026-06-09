import type { FunctionComponent } from "react";
import type { ComponentVariantProps } from "../utils/types";
import { buttonRecipe } from "./button.recipe";

export type ButtonProps = ComponentVariantProps<"button", typeof buttonRecipe>;

export const Button: FunctionComponent<ButtonProps> = ({
  behaviour,
  color,
  isLoading,
  shape,
  size,
  variant,
  className,
  ...props
}) => {
  return (
    <button
      {...props}
      className={buttonRecipe({
        behaviour,
        color,
        isLoading,
        shape,
        size,
        variant,
        className,
      })}
    />
  );
};
