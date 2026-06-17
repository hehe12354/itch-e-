const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// allow tflite files
config.resolver.assetExts.push("tflite");

module.exports = config;