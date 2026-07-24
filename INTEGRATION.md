# Integration in ein Projekt

## Was dieses Paket liefert

- Consent Mode v2 Banner (Logik fertig)
- Default-Script-Generator fürs Layout
- Helpers für Marketing-/Statistik-Consent
- Eigenes CSS (keine Projekt-Tailwind-Abhängigkeit)

## Was du pro Projekt noch machst

1. **Paket installieren** (`npm install git+https://github.com/kachelmuss/advance-consent.git`)
2. **Storage-Key** wählen (z. B. `ad_consent`, `pc_consent`) und an **beiden** Stellen setzen:
   - `getConsentDefaultScript("dein_key")`
   - `<ConsentBanner storageKey="dein_key" />`
3. **Layout:** Consent-Default-Script als Erstes im `<body>`, danach GTM, am Ende `<ConsentBanner />`
4. **Styles importieren:** `import "@advance-digital/consent/styles.css"`
5. **Theme:** CSS-Variablen an Markenfarben anpassen
6. **Altes CMP entfernen** (Cookiebot, Borlabs, …)
7. **Datenschutz-Text** auf eigenen Consent-Banner umstellen
8. **GTM prüfen:** Consent Mode und/oder Trigger `consent_status`
9. Optional: Maps / iframes an `getStatisticsConsent()` koppeln; `RenewButton` oder `openConsentBanner()` für „Einstellungen ändern“

## Nicht ändern

- Kategorien-Mapping (Funktional / Statistik / Marketing)
- Ablauf 6 Monate / 5 Tage
- Eventname `consent_status`
- Modal + Scroll-Sperre

## Update auf neuesten Stand

```bash
npm update @advance-digital/consent
# oder neu installieren:
npm uninstall @advance-digital/consent
npm install git+https://github.com/kachelmuss/advance-consent.git
```

Bei Git-Submodule / File-Copy: im `advance-consent`-Repo `git pull` und Dateien erneut übernehmen.
