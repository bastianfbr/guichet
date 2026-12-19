import { defineConfig } from 'wxt'

// Permissions are D-005: anything more needs a new decision.
export default defineConfig({
  manifestVersion: 3,
  browser: 'chrome',
  manifest: {
    name: '__MSG_extName__',
    description: '__MSG_extDescription__',
    default_locale: 'fr',
    permissions: ['storage'],
    host_permissions: ['https://www.allocine.fr/film/*', 'https://www.wikidata.org/w/api.php*'],
  },
})
