import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

const fieldClassName =
    "bg-surface/50 w-full rounded-xl border border-sky-200 px-5 text-sm text-slate-700 transition outline-none placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100";

type FormFieldProps =
    | ({
          multiline?: false;
      } & InputHTMLAttributes<HTMLInputElement>)
    | ({
          multiline: true;
      } & TextareaHTMLAttributes<HTMLTextAreaElement>);

const FormField = (props: FormFieldProps) => {
    if (props.multiline) {
        const { multiline, className = "", ...textareaProps } = props;

        return (
            <textarea
                className={`${fieldClassName} resize-y py-4 ${className}`}
                {...textareaProps}
            />
        );
    }

    const { multiline, className = "", ...inputProps } = props;

    return (
        <input
            className={`${fieldClassName} h-14 ${className}`}
            {...inputProps}
        />
    );
};

export default FormField;
