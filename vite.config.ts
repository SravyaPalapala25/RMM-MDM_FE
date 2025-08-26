import { APP_REMOTE_NAME } from './src/utils/config'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import { dependencies } from './package.json'
import tsconfigPaths from 'vite-tsconfig-paths'
// import chorkidar from "chokidar";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const baseUrl = env.VITE_BASE_URL ?? 'http://localhost:3300'
  const port = env.VITE_APP_PORT ? Number(env.VITE_APP_PORT) : 3300
  const mainAppUrl =
    (env.VITE_MAIN_APP_URL ?? 'http://localhost:8000') + '/remoteEntry.js'

  return {
    base: `/${APP_REMOTE_NAME}`,
    plugins: [
      react(),
      tsconfigPaths(),
      federation({
        name: APP_REMOTE_NAME,
        filename: 'remoteEntry.js',
        exposes: {
          './main-app': './src/apps/main-app.tsx',
          './work-locations-app': './src/apps/work-locations-app.tsx',
        },
        shared: {
          react: {
            requiredVersion: dependencies.react,
            singleton: true,
          },
          'react-dom': {
            requiredVersion: dependencies['react-dom'],
            singleton: true,
          },
          'react-router': {
            requiredVersion: dependencies['react-router'],
            singleton: true,
          },
        },
        remotes: {
          mainApp: {
            type: 'module',
            name: 'mainApp',
            entry: mainAppUrl,
            entryGlobalName: 'mainApp',
            shareScope: 'default',
          },
        },
      }),
      // {
      //   name: "reload-host-on-remote-change",
      //   configureServer(server) {
      //     const watcher = chokidar.watch("src/**/*");
      //     watcher.on("change", () => {
      //       console.log("Remote app changed, refreshing host app...");
      //       server.ws.send({
      //         type: "full-reload",
      //         path: "http://localhost:8000",
      //       });
      //     });
      //   },
      // },
    ],
    server: {
      port: port,
      origin: baseUrl,
    },
    preview: {
      port: port,
    },
    build: {
      modulePreload: false,
      target: 'esnext',
      minify: false,
      sourcemap: false,
    },
  }
})
