# Hjemmesiden til Jack Army Scandinavia

Innlegg ligger i mappen `data/posts` som Markdownfiler med støtte for metainformasjon. Legger man inn en ny markdownfil der vil den dukke opp som en ny artikkel (eventuelt ved publiseringsdato).

## Redigere innhold i Sveltia CMS

Innlegg og tekstsidene kan redigeres i Sveltia CMS på `/admin` (f.eks. https://swanseacity.no/admin). Logg inn med et GitHub-token (fine-grained, med lese- og skrivetilgang til «Contents» i repoet). Endringer lagres som commits direkte på `main`.

Lokalt: kjør `npm run dev`, åpne http://localhost:3000/admin i Chrome eller Edge, velg «Work with Local Repository» og velg prosjektmappen. Da lagres endringene rett i filene her.

Feltene i CMS-et er satt opp i `public/admin/config.yml`. Legger man til eller endrer et felt i `src/lib/posts.ts` eller `src/lib/pages.ts`, må det endres der også.

## Legge til et innlegg gjennom nettsiden til Github

1. Repo: https://github.com/jackarmyscandinavia/jackarmyscandinavia-website

2. Opprett en branch kalt `post/[name]` hvor `[name]` lar deg kjenne igjen branchen din (og gjerne hinter til innholdet). Du kan bruke bindestrek for å dele ord.

![Opprette branch](docs/images/createbranch.png)

3. Pass på at den nye branchen er valgt

![Valgt branch](docs/images/selectedbranch.png)

4. Legg inn et artikkelbilde under `public/images/` hvis du ikke skal bruke et som allerede ligger der.

![Legg inn bilde](docs/images/addimage.png)

Skal du bytte ut et bilde, last det opp med et nytt filnavn i stedet for å erstatte det gamle: nettsiden husker de nedskalerte bildene i opptil 30 dager.

5. Opprett en fil for innlegget under `data/posts/` kalt `[slug].md`, hvor `[slug]` er den siste delen av url'en for artikkelen. Se på filnavnene som ligger der fra før.

![Opprett fil](docs/images/createfile.png)

6. Legg til innhold i filen, formatert følgende måte. Det kan være nyttig å kikke på [Basic Syntax](https://www.markdownguide.org/basic-syntax/) eller [Markdown Cheat Sheet](https://www.markdownguide.org/cheat-sheet/), dersom du ikke har brukt dette før. Se gjerne på noen av de andre filene i `data/posts` om du blir usikker.

```
---
title: 'Her skriver du tittelen på artikkelen'
excerpt: 'Her legger du inn utdraget til førstesiden. Du kan f.eks. kopiere inn første avsnitt.'
coverImage: '/images/[bildet ditt]'
embeddedYouTube: 'youtube-link for å legge inn i artikkelen. Denne linjen kan sløyfes'
date: 'yyyy-mm-dd'
author:
  name: Navnet ditt
ogImage:
  url: '/images/[bildet ditt]'
---

Her skriver du inn innholdet i Markdown-format, utenom tittelen.

```

`ogImage` (bildet som vises når artikkelen deles) og `embeddedYouTube` kan sløyfes. Uten `ogImage` brukes artikkelbildet. Mangler et av de andre feltene, eller er datoen skrevet feil, stopper byggingen med en melding om hvilken fil og hvilket felt det gjelder.

7. Lagre og commit filen.

![Commit fil](docs/images/commitfile.png)

8. Nå er den klar og du kan opprette en pull request. Sjekk at base er `main` og at compare er branchen din. Legg til minst en reviewer og klikk `Create pull request`

![Opprett Pull Request](docs/images/create-pr-2.png)

9. Få den som er reviewer til å godkjenne og merge pull requesten, så skal det bli publisert straks!

## Endre tekstsidene

Tekstene på sidene «Om oss», «Medlemskap», «Vedtekter» og «Betingelser for medlemskap» ligger som Markdown-filer i `data/pages/`, og endres på samme måte som et innlegg. Øverst i hver fil står sidetittel, beskrivelse og bildet som vises ved siden av teksten. Klubbens kontaktopplysninger ligger i `data/clubdetails.json`. I tekstsidene kan de settes inn med f.eks. `{{email}}` eller `{{address.city}}`.

## Bygging og testing

Dersom du vil kjøre denne lokalt, trenger du npm installert (https://nodejs.org/). Deretter må du kjøre kommandoen `npm install` i prosjektmappen for at alle avhengigheter skal bli installert. Så kan man starte en lokal server med `npm run dev` og åpne [http://localhost:3000](http://localhost:3000) for å kikke på siden.

Koden ligger i `src/`:

- `src/app/` – sidene (Next.js App Router), én mappe per adresse
- `src/components/` – komponentene, hver med sin `.module.scss` ved siden av
- `src/lib/` – lesing av innlegg og tekstsider fra `data/`, og Markdown-omforming
- `src/config/navigation.ts` – lenkene i menyen og bunnteksten
- `src/styles/` – felles stiler

Før en pull request: `npm run prettier`, `npm run validate`, `npm run typecheck` og `npm run build`.
