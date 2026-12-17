# DeepSeek Harness

The agent can run commands that access all of this service's data, not only the selected workspace.
**Do not run this service alongside services you don't trust.** Other services on the same StartOS
server can access the agent while it is running without the web interface password.

## Documentation

- [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) — the upstream project's README,
  covering the agent, its tools, and its configuration.
- [DeepSeek API documentation](https://api-docs.deepseek.com/) — models, pricing, and how to create
  an API key.
- [Configure models](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/providers.md)
  — adding other providers and custom model APIs on the Models page.

## What you get on StartOS

- **The DeepSeek Harness web interface**, where you chat with the agent and watch it work.
- **A password on the addresses StartOS publishes.** Your browser asks for it when you open one of
  those addresses.
- **A workspace on your server** at `/data/projects`. Local projects and their files are included
  in the service backup.
- **Your chat history**, also kept on the server and backed up.
- **Your choice of model.** DeepSeek or another provider such as OpenAI or Anthropic, set up in the
  app's **Settings → Models**. Or a model you run yourself on this server with **Strata**,
  **llama.cpp**, **vLLM**, or **Ollama**, connected with one action.

Model requests go from your server straight to the provider you chose. Nothing sits in between.

## Getting set up

1. Run **Set Web Interface Password**. The service will not start until you do. Save what it gives
   you — the password is not shown again, and the username is always `admin`.
2. Open the **Web Interface** and enter `admin` and your password when the browser asks.
3. Choose your model:
   - **DeepSeek:** create an API key at [platform.deepseek.com](https://platform.deepseek.com/) and add
     credit (the API is paid). Paste the key when the app asks, or in **Settings → Models**.
   - **A model on this server:** see [Using a local model](#using-a-local-model).
4. Pick a workspace folder and start a conversation.

## Using DeepSeek Harness

### Web interface

Each conversation works in a workspace folder you choose. The folder picker opens on `/data/projects`.
Use **New folder** there for a local project. Keep work in `/data/projects` or a granted shared volume;
files written elsewhere may be lost when the service is rebuilt. Conversations are saved separately.

### Using shared volumes as workspaces

Grant a shared volume to use a folder you keep outside the default workspace:

1. In StartOS, go to **DeepSeek Harness → Shared Volumes**. Choose **Read** or **Read/write** for the volume and wait for the service to restart.
2. Run **Shared Workspace Paths** and copy the path beside the volume's name.
3. Open the **Web Interface** and paste the path into the folder picker.

**Selecting a workspace does not isolate the agent.** Its shell can reach every granted folder and all of this service's data. **Read/write** lets the agent change or delete files. Grant only the folders you need, using **Read** where possible. File contents used in conversations may go to the configured model provider.

If a volume is offline, check **Shared Volumes** in the service's health checks. When StartOS detects that the volume is available again, the service restarts and retries the mount. If it still shows as unavailable after the source returns, restart the service to retry.

Renaming a volume does not change its workspace path. Removing access makes the storage unavailable to the workspace until you grant the same volume again. A different volume with the same name has its own path.

**CIFS network shares:** DeepSeek Harness's built-in file tools cannot create or edit files on these shares, even with **Read/write**. Use a local folder or attached drive if you need the built-in tools to write files.

The service backup saves local workspaces and conversations, not shared volume contents. Back up the shared volume separately. To use a restored copy, grant it to the service and select its new workspace path.

### Using a local model

**Strata, llama.cpp, vLLM, or Ollama on this server:**

1. Start the model server and wait until its model has loaded. Strata also needs its **API Key**
   action run once, so that it has a key to share.
2. Run **Connect Model Servers**, tick the server, and submit. DeepSeek Harness restarts.
3. In a conversation, open the model menu and pick a model under the server's name, for example
   **Strata (StartOS)**.

The server now also shows as a dependency of DeepSeek Harness, so StartOS tells you when it is
stopped. If you change the server's model later, run **Connect Model Servers** again to update the
list. Don't use the server's address from its Interfaces page in **Settings → Models**. Those
addresses can't be reached from inside DeepSeek Harness, so you get a "could not reach" error.

**A model server on another machine:**

1. In the web interface, open **Settings → Models → Add model provider → Custom model API**.
2. Fill in:
   - **Provider ID** — any short lowercase name, such as `lab`. It can't be changed later.
   - **Base URL** — the server's normal LAN address, ending in `/v1`.
   - **API protocol** — **OpenAI Chat Completions**.
   - **API key** — the server's key if it has one, otherwise anything (for example `none`). The field
     can't be left empty for this protocol.
3. Click **Fetch available models**, tick the model, click **Add selected**, then **Create provider**.
4. Pick the model from the model menu in a conversation.

### Actions

- **Set Web Interface Password** — generates the first password. **Reset Web Interface Password**
  replaces it for new requests without a restart. To lock out a device, reset the password and
  then restart the service to close its existing connection. Signing a device out in
  **Settings → Remote connection** does not change the StartOS password.
- **Connect Model Servers** — adds the models of Strata, llama.cpp, vLLM, or Ollama on this server to
  the model menu, or removes them when you untick a server. Run it again after changing a server's
  model.
- **Shared Workspace Paths** — shows the copyable path for each granted shared volume.

Other model providers and their keys are managed in the app, under **Settings → Models**. The
providers named "(StartOS)" belong to **Connect Model Servers**: changes you make to them in the app
are undone the next time the service starts. Leave their API key field blank. StartOS supplies the
key, and a key typed there is removed on the next start.

Session logs are not uploaded to DeepSeek unless you turn on **Upload session log when using the
official model API** in **Settings → General**. The setting only applies to DeepSeek's own API.

## Limitations

- **Choose the HTTPS address.** StartOS checks the password on both HTTP and HTTPS addresses, but
  plain `http://` exposes the password, conversations and workspace traffic to anyone able to
  observe the connection.
- **Hosted providers charge per request.** The agent can use a lot of tokens on a single task, so
  keep an eye on your balance with the provider.
- **Small local models struggle as agents.** The agent leans on tool calling and long context. A small
  model may answer chat but fumble file edits and commands, so pick the largest model your hardware
  runs comfortably.
