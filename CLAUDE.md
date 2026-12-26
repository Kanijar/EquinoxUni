# Ohjeet Claudelle

Tämä on **Equinox Universe**, pixelart 2D -seikkailu- ja taistelupeli Android-puhelimen selaimeen.
Pelaajat ovat 12–15-vuotiaita suomalaisia poikia. **Pelin kieli on suomi**, ja asetuksista voi vaihtaa englantiin.
Ominaisuuspyynnöt tulevat usein pelin suunnittelijalta, joka on nuori: vastaa
selkeästi suomeksi, kerro lopuksi lyhyesti mitä muutit ja miten sitä voi kokeilla.

Arkkitehtuuri ja perustelut: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). Lue se ennen isoja muutoksia.

## Komennot

```bash
npm run dev       # kehityspalvelin (näkyy myös puhelimeen samassa wifissä)
npm run check     # Prettier + ESLint + TypeScript + testit. Aja AINA ennen kuin olet valmis.
npm run lint:fix  # korjaa automaattisesti korjattavat lint-virheet
npm run format    # muotoilee koodin Prettierillä
npm run build     # tuotantoversio dist/-kansioon
```

## Teknologia

TypeScript (strict), Phaser 4, Vite, Vitest, ESLint, Prettier.

**Phaser 4 eroaa Phaser 3:sta.** Älä luota muistiin Phaser 3 -API:sta. Tarkista ohjeet
kansiosta `node_modules/phaser/skills/<aihe>/SKILL.md` (esim. `sprites-and-images`,
`physics-arcade`, `input-keyboard-mouse-touch`, `animations`, `tilemaps`, `v3-to-v4-migration`)
ja tyypit tiedostosta `node_modules/phaser/types/phaser.d.ts`.
Esimerkki: `setTintFill()` ei tee mitään Phaser 4:ssä, käytä `setTint(c).setTintMode(Phaser.TintModes.FILL)`.

## Mihin mikin muutos kuuluu

| Pyyntö                                          | Tiedosto                                                                                                                                                                                                                                                                                                                |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Uusi vihollinen                                 | `src/data/enemies.ts` (+ sprite `src/data/sprites-characters.ts`, englanninkielinen nimi `src/i18n/en-content.ts`)                                                                                                                                                                                                      |
| Loppuboss (herääminen, liikkeet)                | `src/data/boss.ts`, vihollinen `src/data/enemies.ts` (`moves`, `backdrop`), säännöt `src/logic/boss.ts` ja `src/logic/enemy-turn.ts` + testit                                                                                                                                                                           |
| Vihollinen kartalle                             | `src/data/map-enemies.ts` (sijainti ruutuina, x itään ja y etelään)                                                                                                                                                                                                                                                     |
| Uusi esine                                      | `src/data/items.ts` + sprite `src/data/sprites-items.ts`. Varuste: `kind: 'gear'`, `slot`, `bonus`. Englanninkielinen nimi `src/i18n/en-content.ts`                                                                                                                                                                     |
| Tehtävät ja tehtävänantajat (Jussi, Ossi)       | tehtävät `src/data/quests.ts`, hahmot `src/data/npcs.ts`, säännöt `src/logic/quest-log.ts`, `src/logic/quests.ts` + testi, näkymä `src/scenes/quest-scene.ts`, englanniksi `src/i18n/en-content.ts`                                                                                                                     |
| Tulivuoren rappuset (Ossi Ketola)               | askelmat `src/data/volcano-stairs.ts`, kraatteri ja saari `src/data/island.ts`, säännöt `src/logic/volcano-stairs.ts` + testi `tests/volcano-stairs.test.ts`, kartta `src/systems/world-map.ts`                                                                                                                         |
| Kulkeva kauppias ja kolikot                     | `src/data/merchant.ts`, tavarat `src/data/merchant-items.ts`, säännöt `src/logic/shop.ts`, `src/logic/coins.ts`, `src/logic/merchant-route.ts` + testit, näkymä `src/scenes/shop-scene.ts`                                                                                                                              |
| Markkinapäivät (Markkinatori, kojut)            | tori, kojut ja aukioloajat `src/data/market.ts`, tavarat `src/data/market-items.ts` (+ kuvat `src/data/sprites-market*.ts`), säännöt `src/logic/market.ts` + testi `tests/market.test.ts`, kartalla `src/systems/market-square.ts`, näkymä `src/scenes/market-scene.ts`, tekstit `src/i18n/fi-market.ts`/`en-market.ts` |
| Kalastus (onget, syötit, saaliit, hai)          | onget, syötit ja saaliit `src/data/fishing.ts`, esineet `src/data/fishing-items.ts`, logiikka `src/logic/fishing.ts` ja `src/logic/fishing-gear.ts` + testit, kartalla `src/systems/fishing-control.ts`, nappi `src/ui/fish-button.ts`                                                                                  |
| Vihollisen pudotukset (drops)                   | `drops` vihollisella `src/data/enemies.ts`, säännöt `src/logic/drops.ts` + testi                                                                                                                                                                                                                                        |
| Reppu ja varusteet                              | säännöt `src/logic/equipment.ts`, `src/logic/backpack.ts`, sivut `src/logic/bag-pages.ts` + testit, näkymä `src/scenes/backpack-scene.ts`                                                                                                                                                                               |
| Kypärät (kypäräpaikka repussa)                  | `src/data/helmet-items.ts` (+ kuvat `src/data/sprites-helmets.ts`), myynti `src/data/merchant.ts`, pudotukset `src/data/enemies.ts`, päässä `HELMET_SHAPES` `src/data/gear-shapes.ts` + `src/data/gear-looks.ts`, testi `tests/helmets.test.ts`                                                                         |
| Varusteet hahmon päällä (ase, haarniska, koru)  | ulkonäkö `src/data/gear-looks.ts`, kuviot `src/data/gear-shapes.ts`, säännöt `src/logic/hero-gear.ts` + testi `tests/hero-gear.test.ts`, tekstuuri `src/systems/hero-texture.ts`                                                                                                                                        |
| Aseiden iskuanimaatiot (miekka, nuija, sauva)   | iskun tapa asemuodolle `src/data/weapon-strikes.ts`, sankarin jako vartaloksi ja aseeksi `src/logic/weapon-strike.ts` + testi `tests/weapon-strike.test.ts`, animaatiot `src/ui/battle/weapon-strikes.ts`, `hero-attacks.ts`, `magic-orb.ts`, ajat `src/config/strike-config.ts`, äänet `src/data/strike-sounds.ts`     |
| Uusi paikkakunta tai tie                        | `src/data/towns.ts` (sijainti ruutuina, kartta `src/data/island.ts`)                                                                                                                                                                                                                                                    |
| Kartan muoto, järvet, maasto                    | `src/data/island.ts` (+ ruutujen kuvat `src/data/sprites-tiles.ts`)                                                                                                                                                                                                                                                     |
| Hahmonluonti (oma nimi, ulkonäkö)               | värit ja hiustyylit `src/data/hero-looks.ts`, säännöt `src/logic/hero-look.ts`, `src/logic/hero-name.ts` + testi `tests/hero-look.test.ts`, näkymä `src/scenes/hero-scene.ts`                                                                                                                                           |
| Alkuruudun salaisuudet (susi, lima, burgeri)    | säännöt `src/logic/menu-secret.ts`, `src/logic/burger-secret.ts`, arvot `MENU_SECRET`/`BURGER_SECRET` `src/data/rules.ts`, näkymä `src/scenes/menu-scene.ts` + `src/ui/` + testit                                                                                                                                       |
| Dev-varusteet (voimakkaimmat, vain burgerista)  | `src/data/dev-items.ts`, kuvat `src/data/sprites-dev-items.ts`, ulkonäkö `src/data/gear-looks.ts`, testi `tests/dev-gear.test.ts`. Ei kauppoihin, pudotuksiin tai tehtäviin                                                                                                                                             |
| Pelaajan arvot (elämä, nopeus, isku)            | `src/data/player.ts`                                                                                                                                                                                                                                                                                                    |
| Kokemustasot, taistelun vaikeus                 | `src/data/rules.ts`                                                                                                                                                                                                                                                                                                     |
| Kykypisteet (mitä piste antaa)                  | `src/data/skills.ts`, säännöt `src/logic/skill-points.ts` + testi                                                                                                                                                                                                                                                       |
| Loitsut (tulipallo, salama, jäänuoli...)        | `src/data/spells.ts`, säännöt `src/logic/magic.ts`, `src/logic/spells.ts` + testit `tests/magic.test.ts`, `tests/spells.test.ts`, napit `src/ui/battle-menu.ts`                                                                                                                                                         |
| Peikkokuninkaan luola, Excalibur, Noita         | `src/data/cave.ts`, esineet `src/data/cave-items.ts`, säännöt `src/logic/cave.ts` + testi `tests/cave.test.ts`, kartalla `src/systems/cave-entrance.ts`, näkymä `src/scenes/cave-scene.ts`, tekstit `src/i18n/fi-cave.ts`/`en-cave.ts`                                                                                  |
| Taistelun säännöt (vuorot, toiminnot)           | `src/logic/battle.ts` + testi                                                                                                                                                                                                                                                                                           |
| Taistelukaavat                                  | `src/logic/combat.ts` + testi                                                                                                                                                                                                                                                                                           |
| Vihollisten käyttäytyminen kartalla             | `src/logic/enemy-ai.ts` + testi                                                                                                                                                                                                                                                                                         |
| Vihollisten paluu (respawn)                     | aika `src/data/rules.ts` (`RESPAWN_RULES`) tai `respawnMs` vihollisella, säännöt `src/logic/respawn.ts` + testi                                                                                                                                                                                                         |
| Taistelunäkymän ulkoasu ja napit                | `src/ui/battle-view.ts` (kokoaa osat `src/ui/battle/`), `src/ui/battle-menu.ts`, mitat ja ajat `src/config/battle-config.ts`                                                                                                                                                                                            |
| Taistelun taustat ja hiukkasefektit             | `src/data/battle-backdrops.ts` (tausta maaston mukaan), `src/data/battle-effects.ts`, säännöt `src/logic/battle-look.ts` + testi, kerrokset ja yö `src/ui/battle/backdrop.ts`                                                                                                                                           |
| Maaston hidastus (metsä)                        | kerroin `speedFactor` maastolla `src/data/world.ts`, säännöt `src/logic/terrain-speed.ts` + testi, lehtiefekti `src/ui/leaf-rustle.ts`                                                                                                                                                                                  |
| Kulkuneuvo (Bugatti, nopeampi kulku)            | esine `kind: 'vehicle'` `src/data/items.ts`, säännöt `src/logic/vehicle.ts` + testi, E/nappi `src/systems/vehicle-control.ts`                                                                                                                                                                                           |
| Vene, venekauppa ja pienet saaret               | veneet `src/data/boat-items.ts` (+ kuvat `src/data/sprites-boats.ts`), saaret `src/data/isles.ts`, kauppa `src/data/boat-shop.ts`, viholliset/esineet/tehtävät `src/data/isle-*.ts`, säännöt `src/logic/sailing.ts` + testi, kartalla `src/systems/boat-control.ts`, `boat-dock.ts`                                     |
| Grafiikan tyyli (paletti, ääriviivat)           | tyyliopas `docs/GRAFIIKKA.md`, paletti `src/data/palette.ts`, ääriviiva `src/logic/sprite-outline.ts` (+ säännöt `src/data/sprite-outline.ts`) + testi `tests/sprite-outline.test.ts`                                                                                                                                   |
| Maastojen pehmeät rajat, ruutuversiot, vesi     | järjestys ja asetukset `src/data/tile-edges.ts`, säännöt `src/logic/tile-edges.ts`, `src/logic/tile-variants.ts` + testi `tests/tile-edges.test.ts`, kartalla `src/systems/world-edges.ts`, `tile-animation.ts`                                                                                                         |
| Kävely- ja lepoanimaatio kartalla               | ajat `src/data/walk-frames.ts`, kuvat `src/logic/walk-frames.ts` + testi `tests/walk-frames.test.ts`, tekstuurit `src/systems/walk-animation.ts`, vaihto `src/entities/walk-animator.ts`                                                                                                                                |
| Vuorokausi ja valot kartalla                    | ajat ja valojen säteet `src/data/day-cycle.ts`, säännöt `src/logic/day-cycle.ts` + testi `tests/day-cycle.test.ts`, valokerros `src/systems/day-light.ts`, mitat `src/config/lighting-config.ts`, asetus "Valaistus" `src/logic/settings.ts`                                                                            |
| Kivet ja muut esteet maastossa                  | määrä ja sääntö `ROCKS` `src/data/world.ts`, sijoittelu `src/logic/rocks.ts` + testi `tests/rocks.test.ts`, kuva `src/data/sprites-tiles.ts`                                                                                                                                                                            |
| Liikkumisen ohjaus                              | `src/systems/controls.ts` (+ `src/ui/`)                                                                                                                                                                                                                                                                                 |
| Ruudulla näkyvät tiedot kartalla                | `src/ui/hud.ts`                                                                                                                                                                                                                                                                                                         |
| Minikartta ja iso kartta                        | värit `src/data/minimap.ts`, mitat `src/config/minimap-config.ts`, säännöt `src/logic/minimap.ts` + testi `tests/minimap.test.ts`, minikartta `src/ui/minimap.ts`, iso kartta `src/scenes/map-scene.ts`                                                                                                                 |
| Pelin nimi (alkuruutu, otsikko, PWA)            | `src/data/game-info.ts` (ei muualle: muut paikat lukevat nimen sieltä)                                                                                                                                                                                                                                                  |
| Pelin versio (alkuruudun alakulma)              | Numero tulee automaattisesti PR:stä (PR #25 → `0.25`), julkaisuaika buildista: `src/logic/release-*.ts` + testi. Vaihe (`'alfa'` → `'beta'`) ja alku (`0`): `src/data/game-info.ts`                                                                                                                                     |
| Pelin kuvake ja asennus (PWA)                   | kuvake `src/data/app-icon.ts`, manifesti `src/data/game-info.ts`, ASENNA-nappi `src/ui/install-button.ts` + testi `tests/pwa.test.ts`                                                                                                                                                                                   |
| Tekstit pelaajalle                              | suomeksi `src/i18n/fi.ts`, englanniksi `src/i18n/en.ts` (samat avaimet), vihollisten ja esineiden englanninkieliset nimet `src/i18n/en-content.ts`, testi `tests/i18n.test.ts`                                                                                                                                          |
| Sankarin talo ja 10 parhaan lista               | talo `src/data/house.ts`, säännöt `src/logic/leaderboard*.ts` + testi `tests/leaderboard.test.ts`, kirosanat `src/data/blocked-names.ts`, palvelin `worker/presence/`, näkymä `src/scenes/house-scene.ts`                                                                                                               |
| Pelaajalaskuri (montako pelaa nyt)              | `src/net/` (rajapinta `presence.ts`), näkymä `src/ui/player-count-label.ts`, palvelin `worker/presence/`, ohje `docs/PELAAJALASKURI.md`                                                                                                                                                                                 |
| Ideaviestit (IDEAT, Tykkäysmiekka)              | säännöt `src/logic/ideas.ts`, `idea-text.ts`, `rate-limit.ts`, `like-reward.ts` + testit, näkymä `src/scenes/ideas-scene.ts` + `src/ui/ideas/`, palvelin `worker/presence/` (`ideas-room.ts`), vakiot `src/config/ideas.ts`                                                                                             |
| Ääniefektit                                     | `src/data/sounds.ts`, soitto `playSound('id')` (`src/systems/sound-fx.ts`, koodiäänet `sound-synth.ts`), oma äänitiedosto `file` + `public/sounds/` (ohje `docs/AANET.md`), kaupan avausääni `openSound`, vihollisen kuolinääni `deathSound` (`src/data/death-sounds.ts` + testi)                                       |
| Asetukset (valo, äänet, kieli, valaistus)       | `src/logic/settings.ts` + testi, näkymä `src/scenes/settings-scene.ts`, rajat `src/config/persistence.ts`                                                                                                                                                                                                               |
| POISTU-nappi kartalla (tallenna ja alkuruutuun) | nappi `src/ui/leave-button.ts`, mitat `src/config/leave-config.ts`, näkymä `src/scenes/leave-scene.ts`, tallennuspaikka `src/logic/leave-save.ts` + testi, paikan muisti `src/systems/game-slot.ts`, tekstit `src/i18n/fi-leave.ts`/`en-leave.ts`                                                                       |
| Tallennus ja lataus                             | `src/logic/save-*.ts` + testi `tests/save.test.ts`. Uusi kenttä `GameState`en: katso `docs/ARCHITECTURE.md`                                                                                                                                                                                                             |
| Värit, koot, scenejen nimet                     | `src/config/game-config.ts`                                                                                                                                                                                                                                                                                             |
| Uusi näkymä (esim. kauppa)                      | uusi tiedosto `src/scenes/`, lisää `SCENES`-listaan ja `src/main.ts`:iin                                                                                                                                                                                                                                                |
| Uusi pelijärjestelmä                            | uusi tiedosto `src/systems/`, kutsutaan `world-scene.ts`:stä tai `battle-scene.ts`:stä                                                                                                                                                                                                                                  |

## Säännöt (lintteri ja CI valvovat)

1. **Tiedosto max 300 riviä** (data/ 400), **funktio max 60 riviä**, complexity 12, max 4 parametria.
   Kun raja tulee vastaan, **jaa tiedosto** pienempiin osiin. Älä nosta rajoja, älä käytä
   `eslint-disable`-kommentteja.
2. **`src/logic/` ja `src/data/` eivät saa tuoda Phaseria.** Pelisäännöt ovat puhdasta
   TypeScriptiä, jotta ne voi testata.
3. **Sisältö on dataa.** Uusi vihollinen/esine/paikkakunta = uusi olio data-tiedostoon, ei uutta luokkaa.
4. **Kaikki pelaajalle näkyvä teksti `src/i18n/fi.ts`:ään**, hyvällä suomen kielellä, **ja sama englanniksi
   `src/i18n/en.ts`:ään.** Uusi vihollinen tai esine saa englanninkielisen nimen `src/i18n/en-content.ts`:ään.
   Koodissa tekstit haetaan `TEXT`illä (`src/i18n/text.ts`) vasta piirrettäessä, ei tiedoston ylätasolla.
5. **Ei maagisia numeroita**: vakiot `config/`- tai `data/`-kansioon.
6. **Uudelle logiikalle testi** `tests/`-kansioon. Sisältö tarkistetaan `tests/content.test.ts`:llä.
7. **Tiedostonimet kebab-case** (`enemy-ai.ts`), luokat PascalCase, yksi asia per tiedosto.
8. Kommentit ja testien nimet suomeksi. Koodin tunnisteet (muuttujat, funktiot) englanniksi.
9. Pidä riippuvuussuunta: `scenes → systems/ui → entities → logic`, ja kaikki saavat käyttää `data/`, `config/`, `i18n/`.

## Työskentelytapa uudelle ominaisuudelle

1. Selvitä yllä olevasta taulukosta, mihin muutos kuuluu. Jos pyyntö on epäselvä, tee
   todennäköisin tulkinta ja kerro se.
2. Jos tarvitaan uusi datakenttä, lisää se ensin `src/data/types.ts`:ään.
3. Toteuta pienin toimiva versio. Mieluummin monta pientä tiedostoa kuin yksi iso.
4. Lisää tai päivitä testit.
5. Aja `npm run check` ja korjaa kaikki virheet.
6. Kerro lopuksi suomeksi: mitä muuttui, miten sitä kokeillaan pelissä, ja yksi ehdotus jatkoon.

## Pelisuunnittelun raamit

- Ikäsuositus 12+: fantasiaväkivalta ilman verta, ei kiroilua.
- Ei mainoksia, rahan käyttöä, chattia tai henkilötietojen keruuta.
- Puhelin vaakatasossa, pelattava peukaloilla: napit vähintään ~40 px (pelin pikseleinä)
  ja ruudun reunoilla, tärkeä tieto ruudun yläosassa.
