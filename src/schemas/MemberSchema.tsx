
import * as Yup from "yup";

export const validationSchemaMember = Yup.object({
  name: Yup.string()
    .min(3, "Name must be at least 3 characters")
    .required("Name is required"),

  email: Yup.string()
    .email("Please enter a valid email")
    .required("Email is required"),

  role: Yup.string()
    .required("Role is required"),
});
