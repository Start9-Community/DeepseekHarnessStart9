import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.3.0-rc.3:1',
  releaseNotes: {
    en_US: `Use StartOS shared volumes as workspaces. Copy a folder path from the Shared Workspace Paths action. Use local folders or attached drives for built-in file editing; those tools cannot create or edit files on CIFS shares.

[Full upstream release notes](https://github.com/deepseek-ai/deepseek-harness/releases)`,
    es_ES: `Usa volúmenes compartidos de StartOS como espacios de trabajo. Copia la ruta de la carpeta con la acción Rutas de espacios de trabajo compartidos. Usa carpetas locales o unidades conectadas para editar con las herramientas integradas, que no pueden crear ni editar archivos en recursos CIFS.

[Notas de la versión completas del proyecto original](https://github.com/deepseek-ai/deepseek-harness/releases)`,
    de_DE: `Verwende gemeinsame StartOS-Volumes als Arbeitsbereiche. Kopiere den Ordnerpfad über die Aktion Pfade freigegebener Arbeitsbereiche. Verwende lokale Ordner oder angeschlossene Laufwerke für die Dateibearbeitung mit den integrierten Werkzeugen: Auf CIFS-Freigaben können sie keine Dateien erstellen oder bearbeiten.

[Vollständige Versionshinweise des Upstream-Projekts](https://github.com/deepseek-ai/deepseek-harness/releases)`,
    pl_PL: `Używaj współdzielonych woluminów StartOS jako przestrzeni roboczych. Skopiuj ścieżkę folderu za pomocą akcji Ścieżki współdzielonych przestrzeni roboczych. Do edycji we wbudowanych narzędziach używaj lokalnych folderów lub podłączonych dysków: te narzędzia nie mogą tworzyć ani edytować plików w udziałach CIFS.

[Pełne informacje o wydaniach projektu źródłowego](https://github.com/deepseek-ai/deepseek-harness/releases)`,
    fr_FR: `Utilisez les volumes partagés StartOS comme espaces de travail. Copiez le chemin du dossier via l’action Chemins des espaces de travail partagés. Utilisez un dossier local ou un disque connecté pour modifier des fichiers avec les outils intégrés : ils ne peuvent pas créer ni modifier de fichiers sur les partages CIFS.

[Notes de version complètes du projet d’origine](https://github.com/deepseek-ai/deepseek-harness/releases)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
