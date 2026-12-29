import type tether from "@/shared/data/tether.json"

type Message = (typeof tether)["message"]

/** The email the shop gets each morning, in the words the app writes it. */
export function MorningMessage({ message }: { message: Message }) {
  return (
    <section
      aria-labelledby="morning"
      className="mt-16 grid items-start gap-6 lg:grid-cols-[2fr_3fr] lg:gap-12"
    >
      <div>
        <h2
          id="morning"
          className="text-balance text-3xl font-extrabold leading-tight"
        >
          {message.title}
        </h2>
        <p className="mt-3 text-pretty text-xl leading-snug">{message.text}</p>
      </div>
      <figure
        aria-label="An example of the morning message"
        className="border-[3px] border-fg bg-bg-surface p-5 sm:p-7"
      >
        <p className="text-xl font-extrabold leading-tight">{message.heading}</p>
        {message.groups.map((group) => (
          <div
            key={group.label}
            className="mt-5"
          >
            <p className="font-extrabold text-accent">
              {group.label} ({group.lines.length})
            </p>
            <ul className="mt-1">
              {group.lines.map((line) => (
                <li
                  key={line.job}
                  className="border-t border-fg/25 py-2.5 leading-snug first:border-t-0"
                >
                  <span className="block font-bold">{line.job}</span>
                  {line.text}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="mt-4 text-fg-secondary">{message.footer}</p>
      </figure>
    </section>
  )
}
