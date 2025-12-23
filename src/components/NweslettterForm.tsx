import type { NewsLetter } from "@/types/newsletter";
import { ErrorMessage, Field, Formik, Form } from "formik";
import type { FormikHelpers } from "formik";
import { newsletterSchema } from "@/validation/NewsletterSchema";
import toast from "react-hot-toast";
// import axios from "axios";

const initialValues: NewsLetter = {
    email: "",
}


export function NewsletterForm() {
//   const handleNewsletterForm = async (
//     values: NewsLetter,
//     { resetForm, setSubmitting }: FormikHelpers<NewsLetter>
//   ) => {
//     try {
//       const response = await axios.post(
//         "https://reqres.in/api/users",
//         values
//       );

//       console.log("API Response:", response.data);
//       toast.success("Subscribed successfully!");
//       resetForm();
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to subscribe.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

const handleNewsletterForm = async (
  values: NewsLetter,
  { resetForm, setSubmitting }: FormikHelpers<NewsLetter>
) => {
  console.log("Form values:", values);

  await new Promise((resolve) => setTimeout(resolve, 1000));

  toast.success("Subscribed successfully!");
  resetForm();
  setSubmitting(false);
};


  return (
    <section className="bg-[hsl(var(--color-primary))] py-20 my-7">
      <div className="container px-4 text-center text-white">
        <h2 className="text-2xl md:text-5xl mb-3">
          Wish to know more about admissions and updates? Subscribe now!
        </h2>

        <p className="mb-6 text-lg md:text-xl">
          Get the latest updates and news from Michael School of Computing.
        </p>

        <Formik
          initialValues={initialValues}
          validationSchema={newsletterSchema}
          onSubmit={handleNewsletterForm}
        >
          {({ isSubmitting }) => (
            <Form className="max-w-md mx-auto space-y-4">
              <Field
                name="email"
                type="email"
                placeholder="Enter your email address"
                className="
                  w-full p-3 rounded-md
                  bg-white text-gray-900
                  placeholder-gray-400
                  focus:outline-none focus:ring-2 focus:ring-white
                "
              />

              <ErrorMessage
                name="email"
                component="div"
                className="text-white/90 text-sm"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="
                  w-full py-3 rounded-md font-semibold
                  bg-white text-[hsl(var(--color-primary))]
                  hover:bg-gray-100 transition cursor-pointer
                "
              >
                {isSubmitting ? "Subscribing..." : "Subscribe"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </section>
  );
}
