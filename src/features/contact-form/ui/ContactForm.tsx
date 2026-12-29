import { useContactForm } from "../model/useContactForm"

const controlClass =
  "w-full border-[3px] border-fg bg-bg-surface px-3 text-fg aria-invalid:border-accent"
const buttonClass =
  "h-12 self-start border-[3px] border-fg bg-fg px-6 font-extrabold text-bg hover:bg-bg hover:text-fg disabled:opacity-60"

interface ContactFormProps {
  /** Called with true once a message is sent, and false when the visitor starts another. */
  onSentChange?: (isSent: boolean) => void
}

export function ContactForm({ onSentChange }: ContactFormProps) {
  const { formFields, errors, status, handleChange, handleSubmit, resetForm } =
    useContactForm(onSentChange)

  if (status === "success") {
    return (
      <div className="flex flex-col gap-5">
        <p
          role="status"
          className="text-xl font-bold"
        >
          Your message is on its way. Thank you.
        </p>
        <button
          type="button"
          onClick={resetForm}
          className={buttonClass}
        >
          Write another
        </button>
      </div>
    )
  }

  const field = (name: "name" | "email" | "message") => ({
    id: `contact-${name}`,
    name,
    value: formFields[name],
    onChange: handleChange,
    "aria-invalid": errors[name] !== undefined,
    "aria-describedby": errors[name] === undefined ? undefined : `contact-${name}-error`,
  })

  return (
    <form
      name="contact"
      onSubmit={(e) => void handleSubmit(e)}
      noValidate
      className="flex flex-col gap-4"
    >
      <div hidden>
        <label>
          Leave this empty
          <input
            name="bot-field"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>
      <Row
        name="name"
        label="Name"
        error={errors.name}
      >
        <input
          {...field("name")}
          autoComplete="name"
          className={`${controlClass} h-12`}
        />
      </Row>
      <Row
        name="email"
        label="Email"
        error={errors.email}
      >
        <input
          {...field("email")}
          type="email"
          autoComplete="email"
          className={`${controlClass} h-12`}
        />
      </Row>
      <Row
        name="message"
        label="Message"
        error={errors.message}
      >
        <textarea
          {...field("message")}
          className={`${controlClass} min-h-36 py-2`}
        />
      </Row>
      {status === "error" ? (
        <p
          role="alert"
          className="font-bold text-error"
        >
          That didn't send. Please try again.
        </p>
      ) : null}
      <button
        type="submit"
        disabled={status === "submitting"}
        className={buttonClass}
      >
        {status === "submitting" ? "Sending" : "Send"}
      </button>
    </form>
  )
}

interface RowProps {
  name: string
  label: string
  error?: string
  children: React.ReactNode
}

function Row({ name, label, error, children }: RowProps) {
  return (
    <div>
      <label
        htmlFor={`contact-${name}`}
        className="mb-1 block font-extrabold"
      >
        {label}
      </label>
      {children}
      {error === undefined ? null : (
        <p
          id={`contact-${name}-error`}
          className="mt-1 font-bold text-error"
        >
          {error}
        </p>
      )}
    </div>
  )
}
