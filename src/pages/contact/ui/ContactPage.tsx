import {
  Button,
  Container,
  Field,
  Form,
  Input,
  SectionLabel,
  Separator,
  Textarea,
} from "@/shared/ui"
import { FAQSection } from "@/widgets/faq-section"
import { useContactPage } from "../model/useContactPage"

export function ContactPage() {
  const { email, formFields, errors, status, handleChange, handleSubmit, resetForm } =
    useContactPage()

  const isSubmitting = status === "submitting"

  return (
    <Container
      size="md"
      className="py-16"
    >
      <SectionLabel
        label="CONTACT"
        title="Get In Touch"
      />
      <p className="mt-4 text-fg-secondary">
        Have a project in mind or just want to say hi? Reach out at{" "}
        <a
          href={`mailto:${email}`}
          className="text-accent underline underline-offset-4 transition-opacity hover:opacity-80"
        >
          {email}
        </a>{" "}
        or fill out the form below.
      </p>
      <div className="mt-8">
        {status === "success" ? (
          <div className="rounded-lg border border-green-500 bg-green-500/10 p-6 text-center space-y-4">
            <p className="text-green-400 font-semibold text-lg">Message sent successfully!</p>
            <p className="text-fg-secondary text-sm">
              Thanks for reaching out — I'll get back to you soon.
            </p>
            <Button
              variant="secondary"
              size="sm"
              onClick={resetForm}
            >
              Send Another
            </Button>
          </div>
        ) : (
          <Form
            name="contact"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            noValidate
          >
            <input
              type="hidden"
              name="form-name"
              value="contact"
            />
            {status === "error" && (
              <div className="rounded-md border border-red-500 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                Failed to send. Please try again.
              </div>
            )}
            <Field
              label="Name"
              htmlFor="contact-name"
            >
              <Input
                id="contact-name"
                name="name"
                placeholder="Your name"
                value={formFields.name}
                onChange={handleChange}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                aria-invalid={!!errors.name}
              />
              {errors.name && (
                <p
                  id="contact-name-error"
                  className="text-error text-sm mt-1"
                >
                  {errors.name}
                </p>
              )}
            </Field>
            <Field
              label="Email"
              htmlFor="contact-email"
            >
              <Input
                id="contact-email"
                name="email"
                type="email"
                placeholder="your@email.com"
                value={formFields.email}
                onChange={handleChange}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <p
                  id="contact-email-error"
                  className="text-error text-sm mt-1"
                >
                  {errors.email}
                </p>
              )}
            </Field>
            <Field
              label="Subject"
              htmlFor="contact-subject"
            >
              <Input
                id="contact-subject"
                name="subject"
                placeholder="What's this about?"
                value={formFields.subject}
                onChange={handleChange}
              />
            </Field>
            <Field
              label="Message"
              htmlFor="contact-message"
            >
              <Textarea
                id="contact-message"
                name="message"
                placeholder="Tell me more..."
                className="min-h-[160px]"
                value={formFields.message}
                onChange={handleChange}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                aria-invalid={!!errors.message}
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  className="text-error text-sm mt-1"
                >
                  {errors.message}
                </p>
              )}
            </Field>
            {status === "error" ? (
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                Retry
              </Button>
            ) : (
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            )}
          </Form>
        )}
      </div>
      <Separator className="my-12" />
      <FAQSection />
    </Container>
  )
}
