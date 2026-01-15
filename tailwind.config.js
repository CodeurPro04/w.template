export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f7ff',
          100: '#ebefff',
          500: '#4f46e5', // indigo-600
        },
        accent: {
          500: '#f59e0b' // amber-500
        }
      }
    }
  },
  plugins: [],
}
