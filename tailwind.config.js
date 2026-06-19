/** @type {import('tailwindcss').Config} */

/**follow the instruccions to setup tailwind
 * https://v3.tailwindcss.com/docs/guides/vite */
export default {
  //we need top tell were is our index and also where is our code and the kind of files that he will find
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
