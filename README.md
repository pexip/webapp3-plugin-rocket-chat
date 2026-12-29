# Web App 3 Plugin: Rocket.Chat

This plugin allows you to integrate Rocket.Chat with Pexip Infinity. You can
define the Rocket.Chat channel to be used in the conference URL. The plugin will
open the Rocket.Chat channel in a new section inside the conference in the Web
App 3.

![Conference](./assets/conference.png)

## Configure Pexip Infinity and Rocket.Chat

To use this plugin, you need to configure Pexip Infinity and Rocket.Chat. You
can get more information about how to configure both in the
[Pexip Docs Portal](https://docs.pexip.com/admin/rocket_chat_intro.htm#persistent).

### Configuration requirements starting from Infinity v37

The `id` of the plugin in the manifest should be `webapp3-plugin-rocket-chat` to
support the new Widget concept.

In addition, because of the tightened security in v37,
`"sandboxValues": ["allow-same-origin", "allow-forms"]` needs to be added to the
plugin config in the manifest.

More information about the above change can be found here:
https://developer.pexip.com/docs/infinity/web/plugins/webapp-3/sandbox-security

Your manifest will now look something like the following.

```jsonc
{
  ...
  "plugins": [
    {
      "id": "webapp3-plugin-rocket-chat",
      "src": "...",
      "sandboxValues": ["allow-same-origin", "allow-forms"]
    }
  ]
}
```

## Run for development

- To be able to build the plugin, you need to comply with the following versions
  or higher:

  | NodeJS   | NPM     |
  | -------- | ------- |
  | v22.19.0 | v10.0.0 |

- Create a file `.env` in the root of the project with the following content:

```env
VITE_INFINITY_TARGET=<infinity_url>
VITE_DEV_SERVER_PORT=<dev_server_port>
```

The `VITE_INFINITY_TARGET` variable is **mandatory** and should contain the URL
of the Pexip Infinity system where you want to test the plugin.

The `VITE_DEV_SERVER_PORT` variable is an optional variable used to specify the
port on which the development server will run. If not provided, it defaults to
`5173`.

You can check an example in the provided `.env.example` file.

- Install all the dependencies:

```bash
$ npm i
```

- Run the dev environment:

```bash
$ npm start
```

This opens `https://localhost:5173/webapp3/` (or the port set in
`VITE_DEV_SERVER_PORT`) in your browser. The dev server proxies Webapp3 and its
API from `VITE_INFINITY_TARGET` and serves a development branding manifest that
loads your plugin from the dev server (with the `allow-same-origin` and
`allow-forms` sandbox values), so no manual branding setup is needed. A locally
trusted HTTPS certificate is generated automatically with
[mkcert](https://github.com/FiloSottile/mkcert) on the first run (it may ask for
your password to install its local CA).

## Logs and errors

Webapp3 can load several plugins at the same time and all of them write to the
same browser console. To identify the logs and errors of your plugin, use the
`logger` and the `PluginError` class instead of `console` and `Error`. Both add
the plugin name defined in [`package.json`](./package.json):

For example, if the plugin is named `webapp3-plugin-example`, its logs and
errors will look like this:

```typescript
import { logger } from './logger'
import { PluginError } from './PluginError'

logger.info('Loading config')
// [webapp3-plugin-example] Loading config

logger.info('Participant joined', participant)
// [webapp3-plugin-example] Participant joined {...}

throw new PluginError('Failed to get user info')
// Uncaught webapp3-plugin-example Error: Failed to get user info
```

The prefix isn't part of the `message` of the error, so you can still display it
to the user. The logger has the methods `debug`, `info`, `warn` and `error`,
which accept multiple values like the `console` ones. However, they don't
support format specifiers such as `%s`, `%d` or `%c`, so use template literals
instead.

## Run tests

Tests use [Vitest](https://vitest.dev) and live next to the source files with
the `.test.ts` suffix:

```bash
$ npm test
```

## Build for production

To create a package, you will need to first install all the dependencies:

```bash
$ npm i
```

And now to create the package itself:

```bash
$ npm run build
```

Congrats! Your package is ready and it will be available in the `dist` folder.
The next step is to create a Webapp3 branding and copy `dist` into that
branding.

## Available npm scripts

| Script                 | Description                                                  |
| ---------------------- | ------------------------------------------------------------ |
| `npm start`            | Start the development server.                                |
| `npm test`             | Run the tests with Vitest.                                   |
| `npm run lint`         | Check the code with ESLint.                                  |
| `npm run format`       | Format files with Prettier; this modifies files in the repo. |
| `npm run format:check` | Check formatting without modifying files.                    |
| `npm run build`        | Type-check the project and create the production build.      |

If you want to know more about how to deploy your plugin in Pexip Infinity,
check our [Developer Portal](https://developer.pexip.com).
