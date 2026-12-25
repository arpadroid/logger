# README - **_`@arpadroid/logger`_**

![version](https://img.shields.io/badge/version-1.1.0-lightblue)
![node version](https://img.shields.io/badge/node-%3E%3D20.19.0-lightyellow)
![npm version](https://img.shields.io/badge/npm-%3E%3D10.0.0-pink)

>**_Links:_** 📝 [Changelog](CHANGELOG.md) | 🐛 [Issues](https://github.com/arpadroid/logger/issues) | 🤝 [Contributing](#contributing)

> ESM terminal logging helpers with consistent styling, task progress, status messages, and ASCII text output for Node.js projects.

## ✨ Features

🧭 **Task Logging** - Show task subjects, progress, durations, and file sizes

🎨 **Reusable Styles** - Compose status, package, dependency, heading, and muted text styles

📟 **ASCII Output** - Render project names using the bundled `tmplr` Figlet font

🧰 **Focused Subpaths** - Import status helpers without importing the full root surface

🔤 **Type Declarations** - Generated declarations are included for TypeScript consumers

## 📑 Contents

- [Installation](#installation)
- [Quick Start](#quick-start)
- [Status Subpath](#status-subpath)
- [Package Surface](#package-surface)
- [API Overview](#api-overview)
- [Migration](#migration)
- [Contributing](#contributing)
- [License](#license)

<div id="installation"></div>

## 📦 Installation

Requires Node.js 20.19 or newer and npm 10 or newer.

```bash
npm install @arpadroid/logger
```

The package uses ESM (`import`) exports. `chalk` and `figlet` are runtime dependencies; `@arpadroid/tools-iso` is a peer dependency used by file-size and task helpers. Its bundled Figlet font is included in the package.

<div id="quick-start"></div>

## 🚀 Quick Start

```javascript
import { getAsciiText, log, logStyle } from '@arpadroid/logger';

log.task('module', 'Building assets');
log.info('Build complete');
console.log(logStyle.heading('Release report'));
console.log(getAsciiText('logger'));
```

<div id="status-subpath"></div>

## 📍 Status Subpath

Use the dedicated subpath when only status formatting or output helpers are needed:

```javascript
import { infoLog, logSuccess } from '@arpadroid/logger/status-logs';

console.log(infoLog('Checking release'));
logSuccess('Release ready');
```

## 📦 Package Surface

- Root import: `@arpadroid/logger`
- Status subpath: `@arpadroid/logger/status-logs`
- ESM `import` and `default` conditions are supported; CommonJS `require` is not supported.
- The declaration entry is `dist/@types/types.compiled.d.ts` and the status subpath has its own declaration target.
- The package declares `sideEffects: false`; it does not perform setup or logging on import.
- No CSS, custom elements, browser assets, or CLI commands are provided. Terminal and file-system helpers target Node.js.

## 📖 API Overview

### Logging Collections

- `log` provides `clearLast`, `error`, `warning`, `success`, `info`, `task`, `arpadroid`, and `list` actions.
- `logStyle` provides `error`, `success`, `info`, `task`, `pkg`, `dep`, `muted`, `warning`, `highlight`, `heading`, `subject`, and `taskSubject` formatters.

### Named Helpers

- ASCII: `FONTS`, `getAsciiText`
- Status formatting: `errorLog`, `infoLog`, `successLog`, `warningLog`
- Status output: `logError`, `logInfo`, `logSuccess`, `logWarning`
- Task formatting: `taskLog`, `taskSubjectLog`, `durationLog`, `fileSizeLog`, `subjectLog`, `pkgLog`, `depLog`, `normalizeIcon`, progress icon helpers
- Task output: `logTask`, `logArpadroidProject`, `logList`, `clearLast`
- Stamps: `rollupStamp`, `typescriptStamp`, `cssStamp`, `bashStamp`, `jsStamp`

## 🔄 Migration

`0.0.1` is the initial release, so no package migration is required. Changes after this version will be recorded in [CHANGELOG.md](CHANGELOG.md).

<div id="contributing"></div>

## 🤝 Contributing

This project has specific architectural goals. If you would like to contribute:

1. **[Open an issue](https://github.com/arpadroid/logger/issues/new)** describing the proposal or bug.
2. Wait for maintainer feedback before implementing a change.
3. Include focused tests for changed logging behavior.

Bug reports are always welcome.

## 📄 License

MIT License. See [LICENSE](LICENSE).
