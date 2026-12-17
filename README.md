# @advance-digital/consent

Wiederverwendbarer **Google Consent Mode v2**-Banner für advance-digital Next.js-Projekte.

Ein Repo, aktueller Stand, in jedes Projekt holbar.

## Installation

```bash
npm install git+https://github.com/kachelmuss/advance-consent.git
```

Oder feste Version (Commit/Tag):

```bash
npm install git+https://github.com/kachelmuss/advance-consent.git#v1.0.0
```

## Schnelleinbindung

```jsx
// app/layout.js (oder layout.tsx)
import {
  ConsentBanner,
  getConsentDefaultScript,
} from "@advance-digital/consent";
import "@advance-digital/consent/styles.css";

const CONSENT_DEFAULT = getConsentDefaultScript("ad_consent"); // Key pro Projekt wählen

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>
        <script
          id="consent-default"
          dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT }}
        />
        {/* GTM / TagManager DANACH */}
        {children}
        <ConsentBanner storageKey="ad_consent" />
      </body>
    </html>
  );
}
```

## Theme (CSS-Variablen)

```css
:root {
  --ad-consent-brand: #61bfe3;
  --ad-consent-brand-bright: #1cb4f6;
  --ad-consent-ink: #121314;
  --ad-consent-surface: #151617;
  --ad-consent-fg: #ffffff;
  --ad-consent-muted: #c5c5c4;
  --ad-consent-border: rgba(255, 255, 255, 0.1);
  --ad-consent-z-index: 2147483000;
}
```

Für helle Designs (wie Physio Ceylan) die Variablen auf helles Surface / dunklen Text setzen.

## API

| Export | Beschreibung |
|---|---|
| `ConsentBanner` | Modal-Banner. Prop `anrede="du"` für Seiten in Du-Form, Standard ist `"sie"` |
| `getConsentDefaultScript(key)` | Inline-Script vor GTM |
| `getMarketingConsent(key)` | `true`, wenn Marketing erlaubt |
| `getStatisticsConsent(key)` | `true`, wenn Statistik erlaubt |
| `openConsentBanner()` | Banner erneut öffnen |
| `RenewButton` | Button dafür |
| `pushDataLayer(event, params)` | dataLayer-Helper |

Vollständige Checkliste: [INTEGRATION.md](./INTEGRATION.md)

## Peer Dependencies

- `react`, `react-dom` ≥ 18
- `next` ≥ 13 (App Router)
- `lucide-react`
