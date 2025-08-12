import type { Config } from 'tailwindcss'
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}","./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors:{ ink:"#0A0A0B", paper:"#F4F5F7", accent:"#9AE6B4"},
      fontFamily:{ display:["ui-serif","Georgia","serif"], ui:["ui-sans-serif","Inter","system-ui","Arial","sans-serif"]},
      boxShadow:{ soft:"0 8px 30px rgba(255,255,255,0.06)"}
    }
  }, plugins:[]
}
export default config
