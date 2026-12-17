import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { sharedVolumePath } from '../utils'

export const sharedWorkspacePaths = sdk.Action.withoutInput(
  'shared-workspace-paths',

  async () => ({
    name: i18n('Shared Workspace Paths'),
    description: i18n('Find the folder path for each granted shared volume.'),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  async ({ effects }) => {
    const grants = await sdk.getSharedVolumes(effects).once()

    return {
      version: '1' as const,
      title: i18n('Shared Workspace Paths'),
      message: grants.length
        ? i18n('Copy a path into the DeepSeek Harness folder picker.')
        : i18n('No shared volumes are granted to DeepSeek Harness.'),
      result: grants.length
        ? {
            type: 'group' as const,
            value: grants.map(({ id, name }) => ({
              type: 'single' as const,
              name,
              description: null,
              value: sharedVolumePath(id),
              masked: false,
              copyable: true,
              qr: false,
              launchable: false,
            })),
          }
        : null,
    }
  },
)
