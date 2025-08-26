/// <reference types="vite/client" />
export {}

declare global {
  interface Window {
    __HOST_APP__: boolean
    // Add any other global properties you need
  }
}
