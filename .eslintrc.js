module.exports = {
  extends: '@mate-academy/eslint-config',
  rules: {
    "no-console": 0,
  },
  env: {
    jest: true
  },
  rules: {
    'no-proto': 0
  },
  plugins: ['jest']
};
