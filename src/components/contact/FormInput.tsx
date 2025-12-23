import { Field, ErrorMessage } from "formik";

interface FormInputProps {
  label: string;
  name: string;
  type?: string;
  className?: string;
}

export function FormInput({
  label,
  name,
  type = "text",
  className = "",
}: FormInputProps) {
  return (
    <div>
      <label htmlFor={name} className="block mb-2 text-sm font-medium">
        {label}
      </label>

      <Field
        id={name}
        name={name}
        type={type}
        placeholder={`Enter ${label.toLowerCase()}`}
        className={className}
      />

      <ErrorMessage
        name={name}
        component="div"
        className="text-red-500 text-sm mt-1"
      />
    </div>
  );
}
