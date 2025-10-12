/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // CRITICAL: Enable class-based dark mode
  content: ["./*.html", "./js/**/*.js"],
  safelist: [
    // Background colors
    "bg-blue-100",
    "bg-orange-100",
    "bg-purple-100",
    "bg-green-100",
    "bg-indigo-100",
    "bg-gray-100",
    // Dark mode backgrounds
    "dark:bg-blue-900/50",
    "dark:bg-orange-900/50",
    "dark:bg-purple-900/50",
    "dark:bg-green-900/50",
    "dark:bg-indigo-900/50",
    // Text colors
    "text-blue-800",
    "text-orange-800",
    "text-purple-800",
    "text-green-800",
    "text-indigo-800",
    "text-gray-800",
    // Dark mode text
    "dark:text-blue-300",
    "dark:text-orange-300",
    "dark:text-purple-300",
    "dark:text-green-300",
    "dark:text-indigo-300",

    "cursor-pointer",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
