# Svadobná pozvánka

Jednostránková slovenská pozvánka s programom, odpočtom, mapou, kalendárom, otázkami pre hostí a formulárom na potvrdenie účasti. Projekt používa HTML, CSS a JavaScript bez inštalácie balíkov.

[Doména svadobnej pozvánky](https://jankaasimon.sk/)

## Ako vložiť vlastné údaje

1. Vo [wedding.js](wedding.js) upravte mená, termín, čas, miesto, odkaz na mapu, časy obradu a hostiny (`ceremony.time` a `reception.time`), termín na odpoveď a odpovede na otázky hostí. Použite časový posun platný v dátume svadby. Kalendár má celodňovú udalosť, kým je `allDay` zapnuté. Po potvrdení programu zadajte časy do `startsAt` a `endsAt` a nastavte `allDay` na `false`. Termín pre odpovede zadajte do `replyDeadline` vo formáte `RRRR-MM-DD`. Pri zmene údajov upravte aj zodpovedajúci obsah pre návštevníkov s vypnutým JavaScriptom v [index.html](index.html).
2. Do priečinka `assets` vložte vlastné fotky a nastavte ich pri `photos` vo [wedding.js](wedding.js): `hero` je titulná fotografia pre počítače, `ceremony` fotografia pri obrade a `venue` fotografia hostiny. Pri každej fotografii upravte aj slovný opis v poli `alt`. Titulná fotografia v [index.html](index.html) používa `<picture>`: do šírky 760 px sa načíta zvislá fotka `titulna-praha-mobil-960.webp` alebo `titulna-praha-mobil-1440.webp`, na širších displejoch pôvodná fotka `titulna-praha.jpg`. Pri výmene udržiavajte aktuálne aj `srcset` a rozmery mobilného zdroja, jeho pomer strán v CSS a spoločný opis `alt`.
3. Farby stránky sú v premenných na začiatku [styles.css](styles.css) a odporúčané odtiene oblečenia pri `dress-palette` v [index.html](index.html).
4. Jedlá a poznámku k návrhu menu upravíte v sekcii `menu-hostiny` v [index.html](index.html).
5. Fotografický predel pred príbehom používa vlastnú fotku `assets/predel-kutna-hora.webp`. Predel pred informáciami pre hostí tvoria tri vlastné zvislé fotografie `assets/predel-spolocne-chvile-{1,2,3}-{720,1440}.webp` vedľa seba, aj na mobiloch. Každú možno kliknutím zväčšiť. Pri výmene aktualizujte aj opis `alt`, `srcset` a rozmery v [index.html](index.html). Poradie je cyklistický výlet, fotografia pri drevenej stene a spoločný výskok. Pás má pomer 12 : 5, na mobiloch 9 : 4. Bočné fotky sú ukotvené dole, aby sa ubrala obloha, stredná cez triedu `photo-divider-panel-top` hore, aby sa ubrala spodná časť. Oba fotografické predely používajú rovnaký pohyb: roztrhaný rám stojí na mieste a obraz pod ním sa posúva rýchlosťou 15 % scrollovania, najviac ±64 px. Na menších fotkách rozsah obmedzuje dostupná rezerva obrazu, aby sa neukázali prázdne okraje a zostali viditeľné tváre. Oba predely rešpektujú nastavenie obmedzeného pohybu; bez JavaScriptu zostávajú fotky statické.
6. Informácie v sekcii „Pre hostí“ sú stále viditeľné bloky, ktorých obsah nastavíte v poli `faq` vo [wedding.js](wedding.js). Ilustráciu nastavíte cez `ornament`, položka s `type: "gifts"` má ozdobný nadpis a `answer` môže obsahovať text alebo zoznam odsekov. Rovnaký obsah udržiavajte aj v [index.html](index.html) pre návštevníkov bez JavaScriptu.

## Potvrdenie účasti

Sekcia potvrdenia účasti aj tri odkazy na ňu sú dočasne skryté atribútom `hidden` v [index.html](index.html). Na ich obnovenie odstráňte tento atribút zo sekcie `#rsvp` a odkazov s `href="#rsvp"`.

Ukážkový režim formulára umožňuje vyskúšať jeho správanie. Údaje sa neposielajú ani neukladajú.

Na prijímanie odpovedí si vytvorte formulár v službe, ako je [Formspree](https://formspree.io/), alebo pripojte vlastný HTTPS endpoint. Vo [wedding.js](wedding.js) zadajte jeho adresu do `rsvp.endpoint`, nastavte `rsvp.demo` na `false` a podľa potreby upravte `maxGuests`. Endpoint má akceptovať požiadavku POST s JSON poliami `name`, `attendance`, `partySize` a `note`. Pri odmietnutí účasti je `partySize` nula. Pri úspešnom prijatí odpovede endpoint vráti stav 2xx a pri inej doméne musí povoliť požiadavky z domény pozvánky cez CORS. Overte doručenie testovacej odpovede pred rozoslaním.

GitHub Pages aj zdrojový repozitár tejto ukážky sú verejné. Pri úpravách rátajte s tým pri výbere osobných údajov a fotografií. Odpovede hostí patria iba do zvolenej formulárovej služby.

## Nasadenie

GitHub Pages publikuje koreň vetvy `main`. Na lokálny náhľad môžete otvoriť `index.html` v prehliadači. Pre lokálny HTTP náhľad stačí ľubovoľný statický server v koreňovom priečinku projektu.

Vlastnú doménu `jankaasimon.sk` určuje súbor [CNAME](CNAME). Hodnoty DNS pre Websupport a postup overenia sú v [návode na pripojenie domény](docs/websupport-dns.md).

## Porovnanie svadobných webov

| Portál | Čo ponúka a ako sa to premietlo do pozvánky |
| --- | --- |
| [Sa-Berú.sk](https://www.sa-beru.sk/) | Slovenský web pre hostí zdôrazňuje čas a miesto obradu. Obe informácie majú na pozvánke zreteľné miesto. |
| [Plánujeme svadbu](https://www.planujemesvadbu.sk/) | Slovenský portál spája web pre hostí s mapou svadby a parkovania. Pozvánka má odkaz na mapu a praktické informácie o príchode. |
| [Vowly](https://vowly.love/sk) | Česká služba spája informácie, RSVP a galériu na jednom odkaze. Pozvánka drží program, miesto aj odpoveď na jednej stránke. |
| [Joy](https://withjoy.com/wedding-website/) | RSVP zahŕňa účasť a požiadavky k jedlu. Formulár sa preto pýta na účasť, veľkosť skupiny a voliteľnú poznámku. |
| [Zola](https://www.zola.com/wedding-planning/website) | Informácie o obrade, doprave a ubytovaní sú súčasťou webu pre hostí. Pozvánka má harmonogram a samostatnú sekciu praktických otázok. |

## Fotografie

- Predel pred príbehom — vlastná fotografia páru z Kutnej Hory.
- Predel pred informáciami pre hostí — tri vlastné fotografie páru.
- Titulné fotografie z Prahy pre počítače a mobily — vlastné fotografie páru.
- Kostol Najsvätejšej Trojice vo Sverepci — dodaná fotografia upravená pomocou AI a rozšírená na šírku pre web.
- [Svadobná sála Kursalonu v Nimnici — Svadba od Zážitkárov](https://svadbaodzazitkarov.sk/oblubeny-priestor-kursalon-nimnica/#gallery-1)
