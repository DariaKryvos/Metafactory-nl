/**
* This configuration file lets you run `$ sanity [command]` in this folder
* Go to https://www.sanity.io/docs/cli to learn more.
**/
import { defineCliConfig } from 'sanity/cli'

// Same project and dataset as the website and the Studio (with defaults, so
// `sanity deploy` works without environment variables)
import { dataset, projectId } from './sanity/env'

export default defineCliConfig({
  api: { projectId, dataset },
  deployment: {
    appId: 'ny6e94d2ia44t61y47xhxby4',
  },
})
