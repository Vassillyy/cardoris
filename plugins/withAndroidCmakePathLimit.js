const { withGradleProperties } = require('expo/config-plugins');

module.exports = (config) =>
  withGradleProperties(config, (config) => {
    // Keep generated object paths within the Windows limit for Ninja.
    const key = 'expo.android.cmakeObjectPathMax';
    const property = config.modResults.find((item) => item.type === 'property' && item.key === key);
    if (property) {
      property.value = '240';
    } else {
      config.modResults.push({ type: 'property', key, value: '240' });
    }
    return config;
  });
