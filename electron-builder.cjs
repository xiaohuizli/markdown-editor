const { productName } = require('./package.json');

module.exports = {
  appId: 'io.papersearch.desktop',
  productName,
  executableName: 'MarkdownEditor',
  directories: { output: 'dist/windows', buildResources: 'desktop/assets' },
  asar: false,
  npmRebuild: false,
  files: ['desktop/electron/**', 'desktop/assets/**', 'src/**', 'public/**', 'demo/**', 'vendor/licenses/**', 'package.json'],
  win: {
    target: [{ target: 'nsis', arch: ['x64'] }],
    icon: 'desktop/assets/icon.png',
    artifactName: 'MarkdownEditor-${version}-win-${arch}-setup.${ext}',
  },
  nsis: {
    oneClick: false,
    perMachine: false,
    allowToChangeInstallationDirectory: true,
    createDesktopShortcut: true,
    createStartMenuShortcut: true,
    shortcutName: productName,
    uninstallDisplayName: productName,
  },
};
