import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          gold: '#D4AF37',
          green: '#0F3D2E',
          soft: '#F7F5EE'
        }
      },
      boxShadow: {
        soft: '0 12px 40px rgba(15, 61, 46, 0.15)'
      },
      backgroundImage: {
        hero: "linear-gradient(110deg, rgba(15,61,46,0.85), rgba(15,61,46,0.35)), url('https://images.unsplash.com/photo-1577587230708-187fdbef4d91?auto=format&fit=crop&w=2000&q=80')"
      }
    }
  },
  plugins: []
};

export default config;
