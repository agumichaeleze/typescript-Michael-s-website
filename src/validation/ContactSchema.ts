// src/validation/ContactSchema.ts
import * as Yup from "yup";

export const contactSchema = Yup.object().shape({
  name: Yup.string()
    .required("Your name is required")
    .min(2, "Name must be at least 2 characters"),
  subject: Yup.string()
    .required("Subject is required")
    .min(3, "Subject must be at least 3 characters"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  message: Yup.string()
    .required("Message is required")
    .min(10, "Message must be at least 10 characters"),
});
