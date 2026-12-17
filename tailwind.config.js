export default {
  content: ['./src/**/*.{astro,js,jsx,md}'],
  theme: { extend: {
    colors: { navy: { DEFAULT: '#0B1F3A', 800: '#11294a', 700: '#1a365c' }, gold: { DEFAULT: '#C9A54C', light: '#E3C77E', dark: '#8C6F24' }, paper: '#F8F9FA', bronze: '#B08D57' },
    boxShadow: { lux: '0 20px 50px -20px rgba(13,27,42,.35)', gold: '0 10px 30px -10px rgba(201,165,76,.5)' },
    fontFamily: { serif: ['"Playfair Display"', 'Merriweather', 'serif'], sans: ['Inter', 'Roboto', 'sans-serif'] },
    keyframes: { shimmer: { to: { backgroundPosition: '200% center' } }, floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } }, shine: { to: { transform: 'translateX(120%) skewX(-20deg)' } }, pulseRing: { '0%': { boxShadow: '0 0 0 0 rgba(37,211,102,.55)' }, '70%': { boxShadow: '0 0 0 16px rgba(37,211,102,0)' }, '100%': { boxShadow: '0 0 0 0 rgba(37,211,102,0)' } } },
    animation: { shimmer: 'shimmer 6s linear infinite', floaty: 'floaty 6s ease-in-out infinite', 'pulse-ring': 'pulseRing 2.4s infinite' },
  } },
  plugins: [],
}
