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

## Mittakaava

| Asia                        | Koko         |
| --------------------------- | ------------ |
| Pelin ruutu                 | 480 × 270 px |
| Karttaruutu                 | 16 × 16 px   |
| Sankari, hahmot, viholliset | 16 × 16 px   |
| Bossit                      | 24 × 24 px   |
| Esineet                     | 16 × 16 px   |
