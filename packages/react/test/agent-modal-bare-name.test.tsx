// @vitest-environment jsdom
import { settle } from "@ui-sdk/core/testing"
import * as React from "react"
import { createRoot, type Root } from "react-dom/client"
import { afterEach, expect, test } from "vitest"
import { createAgent } from "../src/agent"
import { Button } from "../src/button"
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "../src/dialog"

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
HTMLElement.prototype.showPopover ??= function () {}
HTMLElement.prototype.hidePopover ??= function () {}
Element.prototype.getAnimations ??= () => []
document.head.append(
  Object.assign(document.createElement("style"), {
    textContent: "[popover] { display: block !important }",
  })
)
// Browsers reflect `inert` to the attribute. jsdom doesn't.
Object.defineProperty(HTMLElement.prototype, "inert", {
  configurable: true,
  get(this: HTMLElement) {
    return this.hasAttribute("inert")
  },
  set(this: HTMLElement, value: boolean) {
    this.toggleAttribute("inert", value)
  },
})

let root: Root | undefined
afterEach(async () => {
  await React.act(async () => root?.unmount())
  document.body.replaceChildren()
})

const people = Array.from({ length: 30 }, (_, i) => `person${i}@example.com`)

async function page(title: string, dialog: React.ReactNode) {
  root = createRoot(document.body.appendChild(document.createElement("div")))
  await React.act(async () =>
    root!.render(
      <>
        <table>
          <tbody>
            {people.map((email) => (
              <tr key={email}>
                <td>{email}</td>
                <td>
                  <Button>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Dialog defaultOpen>
          <DialogBackdrop />
          <DialogContent>
            <DialogTitle>{title}</DialogTitle>
            <DialogClose>Cancel</DialogClose>
            {dialog}
          </DialogContent>
        </Dialog>
      </>
    )
  )
  await React.act(settle)
  return createAgent()
}

test("a name in an open modal dialog means the one in the dialog", async () => {
  const agent = await page(
    "Delete person0@example.com?",
    <Button data-agent-confirm="Deletes the user">Delete</Button>
  )
  const result = await React.act(() =>
    agent.act({ steps: [{ ref: "Delete", action: "press" }] })
  )
  expect(result.error?.message).toMatch(/^Needs a person: "Deletes the user"/)
})

test("a name only the page behind an open modal dialog has names the dialog, not the page", async () => {
  const agent = await page("Remove this person?", null)
  const result = await React.act(() =>
    agent.act({ steps: [{ ref: "Delete", action: "press" }] })
  )
  expect(result.error?.message).toMatch(
    /is open over the rest of the page, with the buttons Cancel/
  )
  expect(result.error?.message).not.toMatch(/person\d|names \d+ components/)
})

test("inert content with no modal open still makes a name ambiguous", async () => {
  root = createRoot(document.body.appendChild(document.createElement("div")))
  await React.act(async () =>
    root!.render(
      <div inert>
        <Button>Buy</Button>
        <Button>Buy</Button>
      </div>
    )
  )
  const result = await React.act(() =>
    createAgent().act({ steps: [{ ref: "Buy", action: "press" }] })
  )
  expect(result.error?.message).toMatch(/^"Buy" names 2 components/)
})
