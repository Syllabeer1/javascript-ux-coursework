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


| CDON.com  | Performance  | Accessibility     | Best Practices | SEO           |
|---------------|--------------|-------------------|----------------|---------------|
| Förstasidan   |  67            |  97                 |  100              | 100              |
| Vinylsidan  |  61            |    100               |  100              |   100            |
| Ordersida     | 45             | 97                  |  81              |  69             |



| Min webbsida  | Performance  | Accessibility     | Best Practices | SEO           |
|---------------|--------------|-------------------|----------------|---------------|
| Förstasidan   |  92           |  97                 |  96            | 91             |
|Kategorisidan |  70          |    93             |  96              |   91         |
| Ordersida     | 85            | 100                 |  96             |  91             |


Analys
-----------------------

Det som sticker ut, först och främst, är Performance. Mängden JavaScript-filer som laddas in kan minska med flera sekunder (3 sekunder på Bengans.se t.ex.).  Det finns mycket hemsidorna kan göra för att minska antalet JavaScript enligt rapporten. Det är är även anmärkningsvärt att det är samtliga hemsidor har detta problemet, vilket visar att det är vanligt att använda mycket JavaScript.

Det kan även tyda på att ordersidorna innehåller tyngre funktionalitet, exempelvis kundvagn, betalningslösningar, externa skript eller något annat. 

Tillgängligheten är överlag bra på hemsidorna också, enligt accessibiility. Bengans hade överlag sämst betyg på denna punkten.

Däremot så får samtliga hemsidor bra betyg på  Best practices, med lite betyg på ordersidan på CDON.com.

Andra slutsatser att dra:

1. CDON.com har övergripande bäst tekniska kvalitet. 
2. Skivbutiken har bäst prestanda.
3. Bengans.se har störst förbättringspotential inom tillgänlgihet och prestanda, de behöver nog se över JavaScript och deras filer. Detta hade nog förbättrar prestandan.
4. Ordersidorna på samtliga webbsidor har gemensam svaghet med både lågt på SEO och prestanda. 

Sammanfattningsvis visar analysen att det finns förbättringsmöjligheter hos samtliga webbplatser, framförallt prestanda. Ordersidor verkar även ta mycket på prestanda.

Insights styrker detta och samtliga hemsidor trycker på att det finns dålig "Main-thread-kod" eller ineffektivt användande av JavaScript.

Min webbsida har överlag bättre prestanda och presterar allmänt högt, men det är inte så konstigt: Min hemsida har betydligt mindre funktionalitet, JavaScript och funktioner än dessa etablerade företagswebbsidorna.

Insights för min hemsida kretsar framförallt kring performance: Jag har style-sheets som inte används som behöver städas upp, JavaScript som inte används. Bildkvalitén kan även förbättras.

Andra insights är att jag får även förslag på att Skapa en "Meta-description" av min hemsida på SEO.

Stora smällen kommer på kategorisidan och på performance, där den får 70 i betyg. De stora förbättringsområderna är att inladdningen av bilderna är inffektivt samt, precis som på min indexwebbsida, att vissa style-sheets inte laddas in.
