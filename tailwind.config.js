import {
  isolateInsideOfContainer,
  scopedPreflightStyles,
} from "tailwindcss-scoped-preflight";

const sharedConfig = require("@paxanimi-hr-os/hros/ui/tailwind.config.js");

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      ...sharedConfig.default.config.theme.extend,
    },
  },
  plugins: [
    scopedPreflightStyles({
      isolationStrategy: isolateInsideOfContainer(".remote-app-container"),
    }),
  ],
  darkMode: ["class", '[data-mode="dark"]'],
};
