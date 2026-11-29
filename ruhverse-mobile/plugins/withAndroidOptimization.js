const { withGradleProperties } = require('expo/config-plugins');

const OPTIMIZATION_PROPERTIES = [
  { key: 'android.enableMinifyInReleaseBuilds', value: 'true' },
  { key: 'android.enableShrinkResourcesInReleaseBuilds', value: 'true' },
];

/**
 * Enables R8 DEX minification, obfuscation, and resource shrinking in Android release builds.
 */
function withAndroidOptimization(config) {
  return withGradleProperties(config, (mod) => {
    for (const { key, value } of OPTIMIZATION_PROPERTIES) {
      const existing = mod.modResults.find((item) => item.type === 'property' && item.key === key);
      if (existing) {
        existing.value = value;
      } else {
        mod.modResults.push({ type: 'property', key, value });
      }
    }
    return mod;
  });
}

module.exports = withAndroidOptimization;
