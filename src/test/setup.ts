import "@testing-library/jest-dom/vitest"

// jsdom doesn't implement window.matchMedia — required by next-themes
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
})

// Nor scrolling an element into view
Element.prototype.scrollIntoView = () => {}
