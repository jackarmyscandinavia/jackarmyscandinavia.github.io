# Hjemmesiden til Jack Army Scandinavia

Innlegg ligger i mappen `data/posts` som Markdownfiler med støtte for metainformasjon. Legger man inn en ny markdownfil der vil den dukke opp som en ny artikkel (eventuelt ved publiseringsdato).

## Redigere innhold i Sveltia CMS

Innlegg og tekstsidene kan redigeres i Sveltia CMS på `/admin` (f.eks. https://swanseacity.no/admin). Logg inn med et GitHub-token (fine-grained, med lese- og skrivetilgang til «Contents» i repoet). Endringer lagres som commits direkte på `main`.

Lokalt: kjør `npm run dev`, åpne http://localhost:3000/admin i Chrome eller Edge, velg «Work with Local Repository» og velg prosjektmappen. Da lagres endringene rett i filene her.

Feltene i CMS-et er satt opp i `public/admin/config.yml`. Legger man til eller endrer et felt i `src/lib/posts.ts` eller `src/lib/pages.ts`, må det endres der også.

## Endre tekstsidene

Tekstene på sidene «Om oss», «Medlemskap», «Vedtekter» og «Betingelser for medlemskap» ligger som Markdown-filer i `data/pages/`, og kan redigeres i CMS-et. Øverst i hver fil står sidetittel, beskrivelse og bildet som vises ved siden av teksten. Klubbens kontaktopplysninger ligger i `data/clubdetails.json`. I tekstsidene kan de settes inn med f.eks. `{{email}}` eller `{{address.city}}`.

## Kamper og tabell

Neste kamp, siste resultat og tabellen på forsiden hentes fra [football-data.org](https://www.football-data.org/) og oppdateres omtrent hvert kvarter. Det krever en gratis API-nøkkel i miljøvariabelen `FOOTBALL_DATA_TOKEN`: i Vercel for den publiserte siden, og i `.env.local` lokalt. Uten nøkkel vises bare en boks med lenke til kampchatten på Discord. Gratisversjonen dekker bare seriekamper, ikke cupene, og resultatene kan være forsinket.

## Bygging og testing

Dersom du vil kjøre denne lokalt, trenger du npm installert (https://nodejs.org/). Deretter må du kjøre kommandoen `npm install` i prosjektmappen for at alle avhengigheter skal bli installert. Så kan man starte en lokal server med `npm run dev` og åpne [http://localhost:3000](http://localhost:3000) for å kikke på siden.

Koden ligger i `src/`:

- `src/app/` – sidene (Next.js App Router), én mappe per adresse
- `src/components/` – komponentene, hver med sin `.module.scss` ved siden av
- `src/lib/` – lesing av innlegg og tekstsider fra `data/`, og Markdown-omforming
- `src/config/navigation.ts` – lenkene i menyen og bunnteksten
- `src/styles/` – felles stiler

Før en pull request: `npm run prettier`, `npm run validate`, `npm run typecheck` og `npm run build`.
