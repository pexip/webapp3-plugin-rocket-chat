import { registerPlugin } from '@pexip/plugin-api'
import { rcicon } from './icon'
import { logger } from './logger'

const {
  VITE_PLUGIN_NAME: pluginName,
  VITE_PLUGIN_VERSION: pluginVersion,
  VITE_GIT_HASH: gitHash,
  VITE_BUILD_DATE: buildDate
} = import.meta.env

const [majorVersion] = pluginVersion.split('.')
const version = Number(majorVersion)

logger.info(
  `Webapp3 plugin ${pluginName} v${pluginVersion} (${gitHash}, ${buildDate})`
)

const plugin = await registerPlugin({ id: pluginName, version })

const urlParams = new URLSearchParams(window.parent.location.search)
const rid = decodeURIComponent(urlParams.get('rid') ?? '')

if (rid === '') {
  logger.error(
    'RC discussion link (rid) value not present, not loading the button'
  )
} else {
  const rocketChatWidget = await plugin.ui.addWidget({
    type: 'sidePanel',
    src: rid,
    title: 'RocketChat'
  })

  const button = await plugin.ui.addButton({
    position: 'toolbar',
    icon: { custom: { main: rcicon, hover: rcicon } },
    tooltip: 'Rocket Chat'
  })

  button.onClick.add(async () => {
    await rocketChatWidget.toggle()
  })
}
