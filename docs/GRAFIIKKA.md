# Grafiikan tyyliopas

Equinox Universen grafiikka piirretään koodissa merkkiruudukkoina (`src/data/sprites-*.ts`).
Tyyli oppii Terrarian keinoista (ääriviivat, pehmeät maastojen rajat, valo, liikkuvat taustat),
mutta kaikki kuvat, hahmot ja värit ovat omia. Terrarian kuvia, hahmoja tai käyttöliittymää ei kopioida.

## Paletti

Yhteinen paletti on `src/data/palette.ts`: kahdeksan väriporrasta (vihreä, sininen, hiekka, ruskea,
harmaa, punainen, violetti, iho), kuusi sävyä kussakin tummimmasta vaaleimpaan.

- Varjot kääntyvät kohti sinistä tai violettia, valot kohti keltaista.
- Uudessa spritessä käytä paletin sävyjä: `paletteColor('green', 3)`.

## Piirtosäännöt

1. **Valo tulee vasemmalta ylhäältä.** Hahmossa ja esineessä vähintään kolme sävyä: valo, perus ja varjo.
2. **Ääriviiva tulee automaattisesti.** Älä piirrä ääriviivaa ruudukkoon. `src/logic/sprite-outline.ts`
   lisää jokaisen hahmon, vihollisen, esineen ja veneen ympärille 1 px reunan, jonka väri on viereisen
   pikselin oman väriportaan tummin sävy. Jätä siksi spriten reunaan vähintään 1 px tyhjää.
3. **Ei sumeita reunoja.** `pixelArt: true` pysyy, ja kaikki siirrot tehdään kokonaisina pikseleinä.
4. **Maasto hillittyä, hahmot kirkkaita.** Maastossa matala kontrasti, hahmoissa korkea.

Ääriviivaa ei piirretä karttaruutuihin (`tile-`), ikoneihin (`icon-`) eikä isoihin kartan
rakennuksiin. Lista on `src/data/sprite-outline.ts`.

## Kartan maastot

- Jokaisesta maastosta tehdään automaattisesti kolme versiota: alkuperäinen, peilattu ja sivuttain
  siirretty (`src/data/tile-edges.ts` `VARIANT_SHIFT`). Maastoruudun pitää siksi jatkua saumattomasti.
- Maastojen rajoilla `EDGE_PRIORITY`-listassa myöhempi maasto valuu aiemman päälle rosoisena reunana.
  Uusi maasto lisätään listaan oikeaan kohtaan.
- Meri, järvet ja laava liikkuvat hitaasti sivuttain (`ANIMATED_TILES`).

## Animaatiot

Kartan hahmot saavat kävely- ja lepokuvat automaattisesti omasta spritestään
(`src/logic/walk-frames.ts`): kävellessä alimmat 3 riviä (jalat) nousevat vuorotellen vasemmalta ja
oikealta, ja paikallaan yläruumis painuu 1 px alas (hengitys). Piirrä siksi jalat spriten alimmille
riveille ja jätä yläreunaan 1 px tyhjää.

## Vuorokausi ja valot

- Vuorokausi kestää 12 minuuttia kellon mukaan: päivä 7 min, ilta 1 min, yö 3 min, aamu 1 min
  (`src/data/day-cycle.ts`). Kaikilla pelaajilla on sama aika.
- Yöllä kirkkaus on vähintään 55 %. Kylät, laava ja sankari valaisevat ympäristöään.
- Asetus "Valaistus": TÄYSI (hämärä ja valot), KEVYT (vain hämärä) tai POIS (hitaat puhelimet).
- Yö on vain tunnelmaa: se ei muuta vihollisia eikä pelisääntöjä.

## Taistelu

- Taistelun tausta on kolmena kerroksena (taivas, kukkulat, maa puineen), ja taistelun alussa
  lähemmät kerrokset liukuvat paikoilleen eri nopeuksilla. Kukkulat keinuvat hitaasti
  (`src/config/battle-config.ts` `BACKDROP_PARALLAX`, `src/ui/battle/backdrop.ts`).
- Illalla ja yöllä alkanut taistelu saa tumman sävyn ja tuikkivat tähdet (`BATTLE_NIGHT`).
- Vahinkoluvut lentävät kaaressa sivulle (`DAMAGE_NUMBERS`).

## Harvinaisuus ja napit

| Harvinaisuus  | Väri                  | Esimerkki                   |
| ------------- | --------------------- | --------------------------- |
| tavallinen    | valkoinen `#e8e8e8`   | Puukko, Parannusjuoma       |
| hyvä          | vihreä `#6fd66f`      | Kivivasara, tehtäväesineet  |
| harvinainen   | sininen `#5fa8ff`     | Lohikäärmemiekka            |
| eeppinen      | violetti `#c07aff`    | Kristallihaarniska, loitsut |
| legendaarinen | oranssi `#ffa040`     | Excalibur, Kuninkaan viitta |
| dev           | sateenkaari `#ff5fd2` | Dev-varusteet               |

- Varusteen harvinaisuus lasketaan sen lisäyksistä (`src/data/rarity.ts`), joten uusi varuste saa sen
  itse. Poikkeukset (tarinan palkinnot) ovat `RARITY_OVERRIDES`-listassa.
- Repussa harvinaisen esineen ruutu hohtaa sen värillä, ja legendaarinen ja dev sykkivät. Nimi näkyy
  värillisenä harvinaisuuden kanssa.
- Napeissa on kaksisävyinen kehys (valo ylhäällä, varjo alhaalla) ja kullanväriset kulmanastat
  (`BUTTON_FRAME`).

## Mittakaava

| Asia                        | Koko         |
| --------------------------- | ------------ |
| Pelin ruutu                 | 480 × 270 px |
| Karttaruutu                 | 16 × 16 px   |
| Sankari, hahmot, viholliset | 16 × 16 px   |
| Bossit                      | 24 × 24 px   |
| Esineet                     | 16 × 16 px   |
