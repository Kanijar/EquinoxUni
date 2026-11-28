# Äänet peliin

Pelin äänet ovat tiedostossa `src/data/sounds.ts`. Useimmat on tehty koodilla (piippauksia
eri sävelillä), joten äänitiedostoja ei tarvita. Mihin tahansa ääneen voi kuitenkin vaihtaa
oman nauhoitetun äänen.

Esimerkki: kun kulkevan kauppiaan Kaapon kauppa aukeaa, soi ovikello `shop-bell`.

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
