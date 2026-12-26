const isProd = process.env.NODE_ENV === 'production';

export default {
  plugins: {
    autoprefixer: {
      grid: true,
    },
  },
};
