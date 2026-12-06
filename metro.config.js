const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Add 'mjs' to resolver sourceExts to resolve lucide-react-native icon modules
config.resolver.sourceExts.push('mjs');

module.exports = config;
