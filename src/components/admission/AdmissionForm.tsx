import { Formik, Form, Field, ErrorMessage } from "formik";
import type { FormikHelpers } from "formik";
import type { AdmissionFormValues } from "@/types/admission";
import { disciplines } from "@/data/deciplines";
import { states } from "@/data/states";
import { LGAS } from "@/data/LGAS";
import { admissionSchema } from "@/validation/AdmissionSchema";
import toast from "react-hot-toast";
import axios from "axios";

const initialValues: AdmissionFormValues = {
  lastname: "",
  firstname: "",
  course: "",
  email: "",
  phone: "",
  state: "",
  lga: "",
  address: "",
};

export function AdmissionForm() {
  const handleSubmit = async (
    values: AdmissionFormValues,
    { resetForm, setSubmitting }: FormikHelpers<AdmissionFormValues>
  ) => {
    try {
      // Fake API request (works perfectly)
      const response = await axios.post("https://jsonplaceholder.typicode.com/posts", values);
      console.log("API Response:", response.data);

      toast.success("Application submitted successfully!");
      resetForm();
    } catch (error) {
      console.error(error);
      toast.error("Failed to submit application.");
    } finally {
      setSubmitting(false);
    }
  };

  // Shared input styling
  const inputClass = `
    border border-gray-300 rounded-md p-2
    bg-[hsl(var(--color-bg))]/50
    text-[hsl(var(--color-text))]
    focus:outline-none focus:ring-2 focus:ring-[#dd183b]
    appearance-none dark:appearance-none
  `;

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={admissionSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form className="grid md:grid-cols-2 gap-6 py-10">
          {/* Lastname */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold mb-1">Lastname</label>
            <Field
              name="lastname"
              type="text"
              placeholder="Enter Your Last Name"
              className={inputClass}
            />
            <ErrorMessage
              name="lastname"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          {/* Firstname */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold mb-1">Firstname</label>
            <Field
              name="firstname"
              type="text"
              placeholder="Enter Your First Name"
              className={inputClass}
            />
            <ErrorMessage
              name="firstname"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          {/* Course */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold mb-1">Select Course</label>
            <Field as="select" name="course" className={inputClass}>
              <option value="">Select Course</option>
              {disciplines.map((d, index) => (
                <option key={index} value={d}>
                  {d}
                </option>
              ))}
            </Field>
            <ErrorMessage
              name="course"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          {/* State */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold mb-1">Select State</label>
            <Field as="select" name="state" className={inputClass}>
              <option value="">Select State</option>
              {states.map((s, index) => (
                <option key={index} value={s}>
                  {s}
                </option>
              ))}
            </Field>
            <ErrorMessage
              name="state"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          {/* LGA */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold mb-1">Select L.G.A</label>
            <Field as="select" name="lga" className={inputClass}>
              <option value="">Select LGA</option>
              {LGAS.map((l, index) => (
                <option key={index} value={l}>
                  {l}
                </option>
              ))}
            </Field>
            <ErrorMessage
              name="lga"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold mb-1">Email</label>
            <Field
              name="email"
              type="email"
              placeholder="Enter Your Email"
              className={inputClass}
            />
            <ErrorMessage
              name="email"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          {/* Phone */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold mb-1">Phone Number</label>
            <Field
              name="phone"
              type="text"
              placeholder="Enter Your Phone Number"
              className={inputClass}
            />
            <ErrorMessage
              name="phone"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          {/* Address */}
          <div className="flex flex-col md:col-span-2">
            <label className="text-sm font-semibold mb-1">Home Address</label>
            <Field
              as="textarea"
              name="address"
              rows={4}
              placeholder="Enter Your Full Address"
              className={`${inputClass} resize-none`}
            />
            <ErrorMessage
              name="address"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          {/* Submit Button */}
          <div className="flex md:col-span-2 justify-center mt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`
                w-full md:w-1/2 py-3 rounded-lg font-semibold tracking-wide
                bg-[hsl(var(--color-primary))] 
                text-[hsl(var(--color-primary-foreground))]
                shadow-md hover:shadow-lg transition-all duration-300
                cursor-pointer
                ${isSubmitting ? "opacity-60 cursor-not-allowed" : "hover:bg-[hsl(var(--color-primary-hover))]"}
              `}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  Submitting...
                </span>
              ) : (
                "Submit Application"
              )}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
