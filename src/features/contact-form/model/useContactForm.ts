import { useState } from "react"

type FormStatus = "idle" | "submitting" | "success" | "error"

interface FormFields {
  name: string
  email: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function validate(fields: FormFields): FormErrors {
  const errors: FormErrors = {}
  if (!fields.name.trim()) errors.name = "Name is required."
  if (!fields.email.trim()) {
    errors.email = "Email is required."
  } else if (!validateEmail(fields.email)) {
    errors.email = "Please enter a valid email address."
  }
  if (!fields.message.trim()) errors.message = "Message is required."
  return errors
}

const INITIAL_FIELDS: FormFields = { name: "", email: "", message: "" }

export function useContactForm(onSentChange?: (isSent: boolean) => void) {
  const [formFields, setFormFields] = useState<FormFields>(INITIAL_FIELDS)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<FormStatus>("idle")

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    setFormFields((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const validationErrors = validate(formFields)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    const honeypot = String(new FormData(e.currentTarget).get("bot-field") ?? "")
    setErrors({})
    setStatus("submitting")
    try {
      const body = new URLSearchParams({
        "form-name": "contact",
        "bot-field": honeypot,
        name: formFields.name,
        email: formFields.email,
        subject: "Message from parkermanning.com",
        message: formFields.message,
      })
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      })
      if (!response.ok) throw new Error("Network response was not ok")
      setStatus("success")
      onSentChange?.(true)
    } catch {
      setStatus("error")
    }
  }

  function resetForm() {
    setFormFields(INITIAL_FIELDS)
    setErrors({})
    setStatus("idle")
    onSentChange?.(false)
  }

  return {
    formFields,
    errors,
    status,
    handleChange,
    handleSubmit,
    resetForm,
  }
}
