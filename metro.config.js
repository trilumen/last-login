// Last Login reads the Joist engine from the folder next door (../joist/engine).
// Expo's build servers only get this folder, so `npm run build-ios` copies the engine
// into joist-engine/, and Metro uses that copy whenever ../joist isn't there.
// Every package comes from THIS folder's node_modules only.
const fs = require('fs');
const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const projectRoot = __dirname;
const liveEngine = path.resolve(projectRoot, '../joist/engine');
const packedEngine = path.join(projectRoot, 'joist-engine');
const engineRoot = fs.existsSync(liveEngine) ? liveEngine : packedEngine;

const config = getDefaultConfig(projectRoot);
if (engineRoot === liveEngine) config.watchFolders = [liveEngine];
config.resolver.nodeModulesPaths = [path.join(projectRoot, 'node_modules')];
config.resolver.resolveRequest = (context, moduleName, platform) =>
  moduleName.startsWith('@joist/')
    ? context.resolveRequest(context, path.join(engineRoot, moduleName.slice('@joist/'.length)), platform)
    : context.resolveRequest(context, moduleName, platform);

module.exports = config;
