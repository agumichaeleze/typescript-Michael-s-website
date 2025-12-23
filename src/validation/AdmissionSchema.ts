import * as Yup from "yup";

export const admissionSchema = Yup.object().shape({
  lastname: Yup.string().required("Full name is required"),
  firstname: Yup.string().required("Full name is required"),
  course: Yup.string().required("Full name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9]{11}$/, "Phone number must be 11 digits")
    .required("Phone number is required"),
  state: Yup.string().required("Select your state"),
  lga: Yup.string().required("LGA is required"),
  address: Yup.string().required("Address is required"),
});
