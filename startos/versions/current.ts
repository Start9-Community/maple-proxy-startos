import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.6.2:0',
  releaseNotes: {
    en_US:
      'Update Maple Proxy to 0.6.2. Encrypted sessions with the backend use a post-quantum key exchange. Custom backends must support V3 sessions. Full notes: [0.6.1](https://github.com/MaplePrivacyLabs/Maple/releases/tag/v3.4.11), [0.6.2](https://github.com/MaplePrivacyLabs/Maple/releases/tag/v3.4.12)',
    es_ES:
      'Actualiza Maple Proxy a 0.6.2. Las sesiones cifradas con el servidor usan un intercambio de claves poscuántico. Los servidores personalizados deben admitir sesiones V3. Notas completas: [0.6.1](https://github.com/MaplePrivacyLabs/Maple/releases/tag/v3.4.11), [0.6.2](https://github.com/MaplePrivacyLabs/Maple/releases/tag/v3.4.12)',
    de_DE:
      'Aktualisiert Maple Proxy auf 0.6.2. Verschlüsselte Sitzungen mit dem Backend nutzen einen Post-Quanten-Schlüsselaustausch. Eigene Backend-Server müssen V3-Sitzungen unterstützen. Vollständige Versionshinweise: [0.6.1](https://github.com/MaplePrivacyLabs/Maple/releases/tag/v3.4.11), [0.6.2](https://github.com/MaplePrivacyLabs/Maple/releases/tag/v3.4.12)',
    pl_PL:
      'Aktualizacja Maple Proxy do wersji 0.6.2. Szyfrowane sesje z serwerem korzystają z postkwantowej wymiany kluczy. Własne serwery muszą obsługiwać sesje V3. Pełne informacje o wydaniu: [0.6.1](https://github.com/MaplePrivacyLabs/Maple/releases/tag/v3.4.11), [0.6.2](https://github.com/MaplePrivacyLabs/Maple/releases/tag/v3.4.12)',
    fr_FR:
      'Mise à jour de Maple Proxy vers la version 0.6.2. Les sessions chiffrées avec le serveur utilisent un échange de clés post-quantique. Les serveurs personnalisés doivent prendre en charge les sessions V3. Notes complètes : [0.6.1](https://github.com/MaplePrivacyLabs/Maple/releases/tag/v3.4.11), [0.6.2](https://github.com/MaplePrivacyLabs/Maple/releases/tag/v3.4.12)',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
