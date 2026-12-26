const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Ensure Metro resolves .cjs files for Firebase JS SDK compatibility
config.resolver.sourceExts.push('cjs');

// Firebase v10 has a dual-package hazard when package.json `exports` is enabled:
// @firebase/auth's RN build uses require('@firebase/app') (CJS) while firebase/app
// uses ESM, creating two @firebase/app instances ("Component auth has not been registered yet").
// Disable package exports resolution only for firebase / @firebase/* packages.
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (
    moduleName === 'firebase' ||
    moduleName.startsWith('firebase/') ||
    moduleName.startsWith('@firebase/')
  ) {
    return context.resolveRequest(
      { ...context, unstable_enablePackageExports: false },
      moduleName,
      platform
    );
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
