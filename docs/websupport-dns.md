# Pripojenie domény jankaasimon.sk

Web sa publikuje cez GitHub Pages z koreňa vetvy `main`. Súbor [CNAME](../CNAME) nastavuje hlavnú doménu `jankaasimon.sk`; verzia s `www` má smerovať na rovnaký web.

## DNS vo Websupporte

V administrácii Websupportu otvorte doménu `jankaasimon.sk` a správu DNS záznamov. Použite tieto hodnoty (TTL môže zostať 600 sekúnd):

| Typ | Názov | Hodnota |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | simonpapso.github.io |

`@` znamená samotnú doménu `jankaasimon.sk`; ak formulár používa prázdny názov pre hlavnú doménu, nechajte toto pole prázdne. Pri `www` ide o názov `www.jankaasimon.sk`. CNAME neobsahuje `https://` ani názov repozitára.

Pred uložením nových hodnôt nahraďte pôvodné webové záznamy:

- A pre `jankaasimon.sk` a `www.jankaasimon.sk` s hodnotou `37.9.175.133`.
- AAAA pre `jankaasimon.sk` a `www.jankaasimon.sk` s hodnotou `2a00:4b40:aaaa:2001::6`.

Tieto pôvodné hodnoty boli overené 7. decembra 2026. Existujúce MX, TXT a záznamy pre iné subdomény ponechajte. Nameservery môžu zostať na Websupporte. Pre hlavný web v tomto postupe používame IPv4; staré AAAA záznamy by časť návštevníkov smerovali na pôvodný server.

## Overenie a HTTPS

Po uložení DNS treba overiť A záznamy hlavnej domény a CNAME pre `www`, potom stav vlastnej domény v nastavení GitHub Pages a jej HTTPS certifikát. Zapnite `Enforce HTTPS`, keď to GitHub umožní. Zmeny DNS a vystavenie certifikátu môžu trvať až 24 hodín.

Oficiálny postup: [Vlastná doména pre GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
