import { afterEach, describe, expect, it, vi } from "vitest"
import userEvent from "@testing-library/user-event"

import { render, screen } from "@/test/test-utils"

import { ContactPage } from "./ContactPage"

afterEach(() => {
  vi.unstubAllGlobals()
})

async function fillAndSend() {
  const user = userEvent.setup()
  await user.type(screen.getByLabelText("Name"), "Ada")
  await user.type(screen.getByLabelText("Email"), "ada@example.com")
  await user.type(screen.getByLabelText("Message"), "Hello")
  await user.click(screen.getByRole("button", { name: "Send Message" }))
}

describe("ContactPage", () => {
  it("posts the form name and the spam trap to Netlify", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal("fetch", fetchMock)
    render(<ContactPage />)
    await fillAndSend()

    expect(await screen.findByRole("status")).toBeInTheDocument()
    const body = new URLSearchParams(String(fetchMock.mock.calls[0][1].body))
    expect(body.get("form-name")).toBe("contact")
    expect(body.get("bot-field")).toBe("")
    expect(body.get("message")).toBe("Hello")
  })

  it("says so when sending fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }))
    render(<ContactPage />)
    await fillAndSend()
    expect(await screen.findByRole("alert")).toBeInTheDocument()
  })

  it("does not send an empty form", async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal("fetch", fetchMock)
    render(<ContactPage />)
    await userEvent.click(screen.getByRole("button", { name: "Send Message" }))
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
