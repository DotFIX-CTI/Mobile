const { getDefaultConfig } = require("expo/metro-config");

module.exports = (() => {
  const config = getDefaultConfig(__dirname);
  const { transformer, resolver } = config;

  config.transformer = {
    ...transformer,
    babelTransformerPath: require.resolve(
      "react-native-svg-transformer/expo",
    ),
  };
  config.resolver = {
    ...resolver,
    assetExts: resolver.assetExts.filter((ext) => ext !== "svg"),
    sourceExts: [...resolver.sourceExts, "svg"],
  };

  if (process.env.OPENCODE_STUB_MAPS === "1") {
    config.resolver.extraNodeModules = {
      ...config.resolver.extraNodeModules,
      "react-native-maps": "C:/Users/45255137804/AppData/Local/Temp/opencode/stub-maps.js",
    };
  }

  return config;
})();
