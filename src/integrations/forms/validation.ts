import * as v from "valibot";
import { decode, type FormDataInfo } from "decode-formdata";

export const transformFormData = <T extends v.ObjectSchema<any, any>>(
  schema: T,
  info: FormDataInfo = {},
) => {
  return v.pipe(
    v.any(),
    v.transform((input) => decode(input, info)),
    schema,
  );
};
