
import { ErrorMessage, Field } from "formik";
import type { InputInterFace } from "../Types/InputType";

function Input({
  name,
  placeholder,
  type,
  label,
  id,
  htmlFor
}: InputInterFace) {

  return (
    <div className="flex flex-col gap-2">

      <label
        htmlFor={htmlFor}
        className="text-sm font-medium text-gray-300"
      >
        {label}
      </label>

      <Field
        id={id}
        name={name}
        placeholder={placeholder}
        type={type}
        className="w-full rounded-xl border border-white/10 bg-[#1a241f] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
      />

      <ErrorMessage
        name={name}
        component="p"
        className="text-xs text-red-400"
      />

    </div>
  );
}

export default Input;
