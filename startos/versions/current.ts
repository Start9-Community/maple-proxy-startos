import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.6.2:0',
  releaseNotes: {
    en_US:
      'Update Maple Proxy to 0.6.2. Custom backends must support V3 sessions. Requires StartOS 0.4.3 or later.',
    es_ES:
      'Actualiza Maple Proxy a 0.6.2. Los servidores personalizados deben admitir sesiones V3. Requiere StartOS 0.4.3 o posterior.',
    de_DE:
      'Aktualisiert Maple Proxy auf 0.6.2. Eigene Backend-Server müssen V3-Sitzungen unterstützen. Erfordert StartOS 0.4.3 oder neuer.',
    pl_PL:
      'Aktualizacja Maple Proxy do wersji 0.6.2. Własne serwery muszą obsługiwać sesje V3. Wymaga StartOS 0.4.3 lub nowszego.',
    fr_FR:
      'Mise à jour de Maple Proxy vers la version 0.6.2. Les serveurs personnalisés doivent prendre en charge les sessions V3. Nécessite StartOS 0.4.3 ou une version ultérieure.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
