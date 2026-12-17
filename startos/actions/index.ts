import { sdk } from '../sdk'
import { connectModelServers } from './connectModelServers'
import { setPassword } from './setPassword'
import { sharedWorkspacePaths } from './sharedWorkspacePaths'

export const actions = sdk.Actions.of()
  .addAction(setPassword)
  .addAction(connectModelServers)
  .addAction(sharedWorkspacePaths)
