import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.3.0-rc.5:0',
  releaseNotes: {
    en_US: `Updates dsh to 0.3.0-rc.5. The Bash and PowerShell tools run a command even when the model leaves out its description, and a command that times out and moves to the background shows its status more clearly.

[Full upstream release notes](https://github.com/deepseek-ai/deepseek-harness/releases)`,
    es_ES: `Actualiza dsh a 0.3.0-rc.5. Las herramientas Bash y PowerShell ejecutan un comando aunque el modelo omita su descripción, y un comando que agota el tiempo y pasa a segundo plano muestra su estado con más claridad.

[Notas de la versión completas del proyecto original](https://github.com/deepseek-ai/deepseek-harness/releases)`,
    de_DE: `Aktualisiert dsh auf 0.3.0-rc.5. Die Werkzeuge Bash und PowerShell führen einen Befehl auch dann aus, wenn das Modell seine Beschreibung weglässt, und ein Befehl, der nach einer Zeitüberschreitung in den Hintergrund wechselt, zeigt seinen Status deutlicher an.

[Vollständige Versionshinweise des Upstream-Projekts](https://github.com/deepseek-ai/deepseek-harness/releases)`,
    pl_PL: `Aktualizuje dsh do 0.3.0-rc.5. Narzędzia Bash i PowerShell uruchamiają polecenie nawet wtedy, gdy model pominie jego opis, a polecenie, które przekroczy limit czasu i przejdzie w tło, wyraźniej pokazuje swój stan.

[Pełne informacje o wydaniach projektu źródłowego](https://github.com/deepseek-ai/deepseek-harness/releases)`,
    fr_FR: `Met à jour dsh vers 0.3.0-rc.5. Les outils Bash et PowerShell exécutent une commande même quand le modèle omet sa description, et une commande qui dépasse le délai et passe en arrière-plan affiche son état plus clairement.

[Notes de version complètes du projet d’origine](https://github.com/deepseek-ai/deepseek-harness/releases)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
