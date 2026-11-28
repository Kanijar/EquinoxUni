# Äänet peliin

Pelin äänet ovat tiedostossa `src/data/sounds.ts`. Useimmat on tehty koodilla (piippauksia
eri sävelillä), joten äänitiedostoja ei tarvita. Mihin tahansa ääneen voi kuitenkin vaihtaa
oman nauhoitetun äänen.

Esimerkki: kun kulkevan kauppiaan Kaapon kauppa aukeaa, soi ovikello `shop-bell`.

## Vihollisten kuolinäänet

Jokainen vihollinen kuolee taistelussa omalla äänellään. Äänet ovat tiedostossa
`src/data/death-sounds.ts`, ja viholliselle ääni valitaan kentällä `deathSound`
(`src/data/enemies.ts` ja `src/data/isle-enemies.ts`).

| Vihollinen         | Ääni              | Miltä kuulostaa                       |
| ------------------ | ----------------- | ------------------------------------- |
| Lima               | `die-slime`       | märkä "splurts"                       |
| Metsähiisi         | `die-hiisi`       | kimeä, vapiseva "iiik!"               |
| Harmaasusi         | `die-wolf`        | pitkä ulvahdus "auuuu"                |
| Tunturipeikko      | `die-troll`       | syvä voihkaisu ja tömähdys            |
| Ryöstäjä           | `die-robber`      | "aargh!" ja kaatuminen                |
| Peikkokuningas     | `die-troll-king`  | valtava karjaisu ja romahdus          |
| Rantakrapu         | `die-crab`        | kuori rasahtaa, sakset napsuvat       |
| Liejuhirviö        | `die-mud`         | mutainen molskahdus ja kuplat         |
| Virvatuli          | `die-wisp`        | liekki sammuu "pffsss"                |
| Kalliojätti        | `die-giant`       | kivet rytisevät                       |
| Tulilisko          | `die-lizard`      | sähinä ja tsihinä                     |
| Lohikäärme         | `die-dragon`      | mahtava karjaisu ja raskas kaatuminen |
| Hai                | `die-shark`       | haukkaus ja loiskahdus                |
| Jättimustekala     | `die-octopus`     | märkä "blorp"                         |
| Merirosvo          | `die-pirate`      | pärisevä "arrrgh!"                    |
| Viidakkokäärme     | `die-snake`       | pitkä sihahdus "sssss"                |
| Luurankosoturi     | `die-skeleton`    | luut kolisevat kasaan                 |
| Sumuhaamu          | `die-ghost`       | huojuva "uuuuu"                       |
| Jäägolemi          | `die-ice-golem`   | jää särkyy helisten                   |
| Kristallihämähäkki | `die-spider`      | kirkaisu ja kristallien kilinä        |
| Ukkoslintu         | `die-thunderbird` | kirkuna ja ukkosen jylinä             |
| Merikäärme         | `die-sea-serpent` | sihisevä karjaisu ja iso loiskahdus   |

Uusi vihollinen tarvitsee oman kuolinäänen: lisää ääni `death-sounds.ts`:ään ja vihollisen
kohdalle `deathSound: 'die-uusi'`. Testi `tests/death-sounds.test.ts` muistuttaa, jos se unohtuu.

Koodiäänen palat:

- `wave: 'noise'` on kohinaa: läiske, suhina, sihinä tai rytinä. Silloin `freq` kertoo,
  kuinka kirkkaalta kohina kuulostaa (iso luku = sihisevä, pieni = jyrisevä).
- `wobble: { hz: 6, depth: 18 }` saa sävelen huojumaan, kuten suden ulvonnassa.
- Sävelellä voi olla oma `wave` ja `gain`, jos se kuulostaa eri tavalla kuin muu ääni.

Kuolinäänenkin voi vaihtaa omaan nauhoitukseen, esim. oma "auuu" sudelle: lisää
`die-wolf`-äänelle rivi `file: 'sounds/susi-auuu.mp3'` (ohje alla).

## Aseiden iskut

Taistelussa jokainen ase lyö omalla äänellään (`src/data/strike-sounds.ts`): miekan viilto
`strike-slash`, nuijan murskaisu `strike-smash`, keihään pisto `strike-thrust`, sauvan taikapallo
`strike-magic` ja loitsun valmistelu `spell-charge`. Näihinkin voi vaihtaa oman nauhoituksen.

## Oman äänen nauhoitus

1. Nauhoita ääni puhelimen nauhurilla (esim. "Tervetuloa Kaapon kauppaan!" tai kellon kilahdus).
2. Leikkaa hiljaisuus alusta ja lopusta pois. Ilmainen ohjelma siihen on esim. Audacity.
   Lyhyt on parempi: ääniefekti kestää yleensä alle 2 sekuntia.
3. Tallenna tiedosto muodossa **mp3** (toimii kaikissa selaimissa). Myös `ogg`, `wav` ja `m4a`
   käyvät. Anna tiedostolle lyhyt nimi ilman ääkkösiä ja välilyöntejä, esim. `kaapo-tervetuloa.mp3`.

## Oman äänen vaihtaminen peliin

1. Laita tiedosto kansioon `public/sounds/` (luo kansio, jos sitä ei vielä ole).
   GitHubissa: avaa repo, valitse **Add file → Upload files** ja kirjoita polun alkuun
   `public/sounds/`. Tai anna tiedosto Claudelle ja pyydä, että se lisää äänen.
2. Lisää äänen kohdalle `src/data/sounds.ts`:ssä rivi `file`. Esimerkiksi Kaapon kauppa:

   ```ts
   'shop-bell': {
     wave: 'triangle',
     gain: 0.3,
     ring: true,
     file: 'sounds/kaapo-tervetuloa.mp3',
     notes: [ ... ],
   },
   ```

3. Aja `npm run check`. Testi `tests/sounds.test.ts` varmistaa, että tiedosto on oikeassa
   kansiossa ja oikeaa muotoa.

Kun tiedosto latautuu, peli soittaa sen koodilla tehdyn äänen tilalla. Jos tiedosto puuttuu,
kuuluu vanha koodilla tehty ääni, joten peli ei mene rikki. Oma tiedosto soi omalla
voimakkuudellaan (`gain` koskee vain koodiääntä), ja asetusten äänenvoimakkuus koskee sitäkin.

## Uusi ääni toiseen paikkaan

1. Lisää uusi rivi `src/data/sounds.ts`:ään, esim. `'door-open': { ... }`.
2. Soita se koodissa: `playSound('door-open')` (`src/systems/sound-fx.ts`).
3. Kaupan avausäänen voi antaa myös muille kauppiaille kentällä `openSound`
   (venekauppa `src/data/boat-shop.ts`, Noita `src/data/cave.ts`).

Selaimet soittavat ääniä vasta, kun pelaaja on koskenut ruutuun kerran. Peli hoitaa tämän
itse, joten ääniä ei tarvitse soittaa erikseen napautuksesta.
