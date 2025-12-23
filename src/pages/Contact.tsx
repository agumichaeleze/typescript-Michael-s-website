import { Formik, Form, Field, ErrorMessage } from "formik";
import { Send } from "lucide-react";
import toast from "react-hot-toast";

import { contactSchema } from "@/validation/ContactSchema";
import { InfoSection } from "@/components/contact/InfoSection";
import { FormInput } from "@/components/contact/FormInput";
import type { FormikHelpers } from "formik";
import RegisterLink from "@/components/ResgisterLink";



interface ContactFormValues {
  name: string;
  subject: string;
  email: string;
  message: string;
}

export function Contact() {
  const initialValues: ContactFormValues = {
    name: "",
    subject: "",
    email: "",
    message: "",
  };

  const inputClass = `
    w-full px-4 py-3 rounded-lg border
    bg-[hsl(var(--color-bg))]/50
    text-[hsl(var(--color-text))]
    focus:outline-none focus:ring-2 focus:ring-[#dd183b]
  `;

 const handleSubmit = async (
  values: ContactFormValues,
  { resetForm, setSubmitting }: FormikHelpers<ContactFormValues>
) => {
  try {
    console.log(values);
    toast.success("Message submitted successfully!");
    resetForm();
  } catch (error) {
    toast.error("Failed to send message.");
  } finally {
    setSubmitting(false);
  }
};


  return (
    <section id="contact">
      <h1 className="bg-[hsl(var(--color-primary))] text-white py-12 text-4xl md:text-7xl text-center font-bold">
        Contact Us
      </h1>

        <p className="text-center mx-auto text-lg md:text-xl max-w-2xl mt-8 mb-12 font-bold">
          Wish to enquire about admissions, syllabus, or anything else?You can
          walk in during office hours, give us a call or simply submit the form
          here.
        </p>

      <div className="container py-12 grid md:grid-cols-2 gap-12">
        <InfoSection />

        <div className="p-6 border rounded-xl">
          <h3 className="text-2xl font-semibold mb-6 text-center">
            Send A Message
          </h3>

          <Formik
            initialValues={initialValues}
            validationSchema={contactSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-6">
                <FormInput label="Your Name" name="name" className={inputClass} />
                <FormInput label="Subject" name="subject" className={inputClass} />
                <FormInput
                  label="Your Email"
                  name="email"
                  type="email"
                  className={inputClass}
                />

                <div>
                  <label className="block mb-2 text-sm font-medium">
                    Your Message
                  </label>
                  <Field
                    as="textarea"
                    name="message"
                    rows={4}
                    className={`${inputClass} resize-none`}
                  />
                  <ErrorMessage
                    name="message"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-[#dd183b] text-white py-3 rounded-lg cursor-pointer shadow-md hover:shadow-lg transition-all duration-300"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <Send size={18} />
                </button>



                  {/* Submit Button */}
          {/* <div className="flex md:col-span-2 justify-center mt-4">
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
          </div> */}
              </Form>
            )}
          </Formik>
        </div>
      </div>
      <RegisterLink />
    </section>
  );
}
