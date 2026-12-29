import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { CircleCheck, Mail } from "lucide-react";
import { budgets, contact, whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./Brand";

const emptyForm = { name: "", brand: "", email: "", phone: "", budget: "", message: "" };
type FormValues = typeof emptyForm;
type FieldName = keyof FormValues;
type FormErrors = Partial<Record<FieldName, string>>;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!values.brand.trim()) errors.brand = "Enter your brand name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = "Enter an email address like name@brand.com.";
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15 || /[^\d\s()+-]/.test(values.phone))
    errors.phone = "Enter a phone number with at least 10 digits.";
  if (!values.budget) errors.budget = "Choose a budget range.";
  if (values.message.trim().length < 10)
    errors.message = "Tell us a little more, at least 10 characters.";
  return errors;
}

const composeEnquiry = (values: FormValues) =>
  [
    "Hello InfluGlobal, I would like to discuss a campaign.",
    "",
    `Name: ${values.name.trim()}`,
    `Brand: ${values.brand.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Budget: ${values.budget}`,
    "",
    values.message.trim(),
  ].join("\n");

export function EnquiryForm() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [enquiry, setEnquiry] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const update = (field: FieldName, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    // Once a field has been flagged, clear its message as soon as it is fixed.
    if (errors[field]) setErrors({ ...errors, [field]: validate(next)[field] });
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = (Object.keys(emptyForm) as FieldName[]).find((field) => found[field]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    const message = composeEnquiry(values);
    setEnquiry(message);
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  const bind = (field: FieldName) => ({
    id: `enquiry-${field}`,
    name: field,
    value: values[field],
    required: true,
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `enquiry-${field}-error` : undefined,
    className: "field",
    onChange: (event: { target: { value: string } }) => update(field, event.target.value),
  });

  if (enquiry) {
    return (
      <div role="status" className="flex h-full flex-col justify-center py-8">
        <CircleCheck className="size-12 text-emerald" strokeWidth={1.5} aria-hidden="true" />
        <h3 className="display mt-6 text-3xl">Your enquiry is ready to send.</h3>
        <p className="mt-4 max-w-[30rem] text-lg leading-relaxed text-mist">
          WhatsApp should have opened with your details filled in. Press send there to reach{" "}
          {contact.founder}. If it didn't open, use the button below.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink(enquiry)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <WhatsAppIcon className="size-5" />
            Open WhatsApp
          </a>
          {contact.email && (
            <a
              href={`mailto:${contact.email}?subject=${encodeURIComponent("Campaign enquiry")}&body=${encodeURIComponent(enquiry)}`}
              className="btn btn-outline"
            >
              <Mail className="size-5 text-emerald" aria-hidden="true" />
              Send by email
            </a>
          )}
          <button type="button" onClick={() => setEnquiry("")} className="btn btn-outline">
            Edit enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate>
      <h3 className="text-2xl font-semibold">Send an enquiry</h3>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Full Name" error={errors.name}>
          <input {...bind("name")} autoComplete="name" />
        </Field>
        <Field name="brand" label="Brand Name" error={errors.brand}>
          <input {...bind("brand")} autoComplete="organization" />
        </Field>
        <Field name="email" label="Business Email" error={errors.email}>
          <input {...bind("email")} type="email" autoComplete="email" />
        </Field>
        <Field name="phone" label="Phone Number" error={errors.phone}>
          <input {...bind("phone")} type="tel" autoComplete="tel" />
        </Field>
        <Field name="budget" label="Campaign Budget" error={errors.budget} wide>
          <select {...bind("budget")}>
            <option value="">Select a range</option>
            {budgets.map((budget) => (
              <option key={budget}>{budget}</option>
            ))}
          </select>
        </Field>
        <Field name="message" label="Message" error={errors.message} wide>
          <textarea
            {...bind("message")}
            rows={5}
            placeholder="What are you promoting, and who should see it?"
          />
        </Field>
      </div>
      <button type="submit" className="btn btn-primary mt-7 w-full">
        <WhatsAppIcon className="size-5" />
        Send Enquiry on WhatsApp
      </button>
      <p className="mt-4 text-sm leading-relaxed text-mist">
        This opens WhatsApp with your enquiry written out, ready for you to send.
      </p>
    </form>
  );
}

type FieldProps = {
  name: FieldName;
  label: string;
  error?: string;
  wide?: boolean;
  children: ReactNode;
};

function Field({ name, label, error, wide, children }: FieldProps) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={`enquiry-${name}`} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`enquiry-${name}-error`} className="mt-2 text-sm text-alert">
          {error}
        </p>
      )}
    </div>
  );
}
