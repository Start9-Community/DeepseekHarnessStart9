// Constants and helper functions shared across this package's startos/ code.
export const dshPort = 4200 // dsh web, loopback-only inside the container
export const proxyPort = 4201 // web-proxy, the port the interface binds
export const webuiHostId = 'webui'
export const webuiInterfaceId = 'webui'
export const uiUsername = 'admin'

export const sharedVolumeRoot = '/mnt/volumes'

// A volume rename must leave saved workspace paths unchanged.
export function sharedVolumePath(id: string, root = sharedVolumeRoot): string {
  return `${root}/${id}`
}
