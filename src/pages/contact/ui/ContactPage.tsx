import { Button, Container, Field, Form, Input, SectionLabel, Textarea } from "@/shared/ui"
import { siteConfig } from "@/shared/config"
import { useContactPage } from "../model/useContactPage"

export function ContactPage() {
  const { formFields, errors, status, handleChange, handleSubmit, resetForm } = useContactPage()

  const isSubmitting = status === "submitting"

  return (
    <Container
      size="md"
      className="py-16"
    >
      <SectionLabel
        as="h1"
        label="CONTACT"
        title="Get In Touch"
      />
      <p className="mt-4 text-fg-secondary">
        Send a message with the form, or find me on{" "}
        <a
          href={siteConfig.linkedin}
          className="text-accent underline underline-offset-4"
        >
          LinkedIn
        </a>{" "}
        and{" "}
        <a
          href={siteConfig.github}
          className="text-accent underline underline-offset-4"
        >
          GitHub
        </a>
        .
      </p>
      <div className="mt-8">
        {status === "success" ? (
          <div
            role="status"
            className="rounded-lg border border-green-500 bg-green-500/10 p-6 text-center space-y-4"
          >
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
            onSubmit={handleSubmit}
            noValidate
          >
            <input
              type="hidden"
              name="form-name"
              value="contact"
            />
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
            {status === "error" && (
              <div
                role="alert"
                className="rounded-md border border-red-500 bg-red-500/10 px-4 py-3 text-sm text-red-400"
              >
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
    </Container>
  )
}
