import type tether from "@/shared/data/tether.json"

/** The 7:00 message, as the app shows it to staff. */
export function MorningMessage({ message }: { message: (typeof tether)["message"] }) {
  return (
    <section
      aria-labelledby="message"
      className="mt-14 grid items-start gap-6 lg:grid-cols-[2fr_3fr] lg:gap-12"
    >
      <div>
        <h2
          id="message"
          className="text-3xl font-extrabold leading-tight"
        >
          {message.title}
        </h2>
        <p className="mt-2 text-pretty leading-normal">{message.text}</p>
      </div>
      <img
        src="/tether/message.webp"
        alt={message.alt}
        width={560}
        height={965}
        className="h-auto w-full max-w-[560px] border-[3px] border-fg"
      />
    </section>
  )
}
