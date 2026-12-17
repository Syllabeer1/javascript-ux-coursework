Google Lighhouse rapport
=======================

I denna rapport har jag undersökt webbplatsen Skivbutiken.com, Bengans.se samt CDON.com  med avseende att undersöka hur mycket filer som laddas in, vilken mängd data som tas emot samt vilken laddningstid sidorna har.

Urval
-----------------------

Jag valde webbplatsen skivbutiken.com av två skäl; Dels så ska vi skapa en webshop där vi säljer musik men sen är det även en hemsida jag har handlat mycket på över åren så den kändes relevant.

Jag valde förstasidan, genre sidan och populärt på Spotify-sidan.

Till andraval valde jag något liknande; Bengans.se. Denna sida säljer också skivor och jag tyckte därför det var ett intressant jämförelseobjekt.

Slutligen som tredjeval valde jag CDON.com, som också säljer musikskivor.

Metod
-----------------------

DevTools F12. Arbetar med Lighthouse och kryssar i kategorierna Performance, Accessibility, Best Practices och SEO. Analyserar webbsidorna med hjälp av analyze page load.

Resultat
-----------------------


| Skivbutiken.com| Performance  | Accessibility | Best Practices    | SEO           |
|---------------|--------------|-------------------|----------------|---------------|
| Förstasidan   |  73          |  85              |  96             |  85           |
| Vinylsidan  |  61            | 82                 |  96            |  85           |
| Ordersida     |  46            |   100                |  96             | 58              |


| Bengans.se   | Performance  | Accessibility     | Best Practices | SEO           |
|---------------|--------------|-------------------|----------------|---------------|
| Förstasidan   | 50             | 72                  |  96             | 92              |
| Vinylsidan  |  44            |  78                |  96              | 92            |
| Ordersida     | 60             |  66                |   96             |  50             |


| Webbsida 3    | Performance  | Accessibility     | Best Practices | SEO           |
|---------------|--------------|-------------------|----------------|---------------|
| Förstasidan   |  67            |  97                 |  100              | 100              |
| Vinylsidan  |  61            |    100               |  100              |   100            |
| Ordersida     | 45             | 97                  |  81              |  69             |


Analys
-----------------------

Det som sticker ut, först och främst, är Performance. Mängden JavaScript-filer som laddas in kan minska med flera sekunder (3 sekunder på Bengans.se t.ex.).  Det finns mycket hemsidorna kan göra för att minska antalet JavaScript enligt rapporten. Det är är även anmärkningsvärt att det är samtliga hemsidor har detta problemet, vilket visar att det är vanligt att använda mycket JavaScript.

Referenser
-----------------------

Ange de eventuella referenser du använder dig av, om några.