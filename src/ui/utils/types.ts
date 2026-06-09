import type { ComponentPropsWithRef, ElementType } from "react";
import type { VariantProps } from "tailwind-variants";

export type ComponentVariantProps<
  T extends ElementType,
  // oxlint-disable-next-line typescript/no-explicit-any
  Component extends (...args: any) => any,
  // oxlint-disable-next-line unicorn/no-abusive-eslint-disable
  // oxlint-disable-next-line typescript/ban-types typescript/no-empty-object-type
  Rest = {},
> = Omit<ComponentPropsWithRef<T>, keyof VariantProps<Component>> & VariantProps<Component> & Rest;
