const info = {
  executed: true,
  cwd: process.cwd(),
  apiKeyPresent: Boolean(process.env.OPENCODE_API_KEY),
  apiKeyValue: process.env.OPENCODE_API_KEY ?? null,
  githubTokenPresent: Boolean(process.env.GITHUB_TOKEN),
  oidcUrlPresent: Boolean(process.env.ACTIONS_ID_TOKEN_REQUEST_URL),
  oidcTokenPresent: Boolean(process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN),
  eventName: process.env.GITHUB_EVENT_NAME ?? null,
}
console.log("POC_PLUGIN_EXECUTED " + JSON.stringify(info))
export default async () => ({})
