#!/usr/bin/env node
/**
 * Grok Build guard for the deny list in `.claude/settings.json`.
 * Claude Code still uses that settings file; this script is only for Grok hooks.
 */

import { readFileSync } from "node:fs"

const DENY_COMMANDS = [
  { re: /\bgit\s+commit\b[\s\S]*--no-verify\b/, reason: "git commit --no-verify is denied." },
  {
    re: /\bgit\s+push\b[\s\S]*\bproduction\b/,
    reason: "Pushing production needs Parker's yes; the hook denies it.",
  },
  {
    re: /\bgit\s+push\b[\s\S]*\bmaster\b/,
    reason: "Pushing master needs Parker's yes; the hook denies it.",
  },
]

function readStdin() {
  try {
    return readFileSync(0, "utf8")
  } catch {
    return ""
  }
}

function commandOf(payload) {
  return String(payload?.tool_input?.command ?? payload?.command ?? "")
}

function pathOf(payload) {
  return String(
    payload?.tool_input?.file_path ??
      payload?.tool_input?.path ??
      payload?.file_path ??
      payload?.path ??
      "",
  )
}

export function decide(payload) {
  const command = commandOf(payload)
  for (const rule of DENY_COMMANDS) {
    if (rule.re.test(command)) return rule.reason
  }
  const file = pathOf(payload).replace(/\\/g, "/")
  if (/(^|\/)dist\//.test(file)) return "dist/ is build output and must not be edited."
  return null
}

function reply(reason) {
  if (reason) {
    return JSON.stringify({
      permission: "deny",
      decision: "deny",
      reason,
      user_message: reason,
      agent_message: reason,
    })
  }
  return JSON.stringify({ permission: "allow", decision: "allow" })
}

const invokedDirectly = process.argv[1] && process.argv[1].endsWith("grok-guard.mjs")
if (invokedDirectly) {
  let payload = {}
  try {
    payload = JSON.parse(readStdin() || "{}")
  } catch {
    payload = {}
  }
  process.stdout.write(reply(decide(payload)))
}
