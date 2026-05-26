module.exports = function (api) {
  api.cache(true);

  const nativewindPreset = require("nativewind/babel")();

  return {
    presets: ["babel-preset-expo"],
    plugins: [
      ...nativewindPreset.plugins,
    ],
  };
};