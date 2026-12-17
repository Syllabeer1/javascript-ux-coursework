Filer på webben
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

Jag använde nätverksfilen i Microsoft Edge och laddade om utan cache för de tre sidor jag har valt ut enligt urvalet. Jag valde cookie-samtycke för samtliga sidor. Jag använde även Resources för samtliga sidor.

Produktsidan för samtliga tre sidor är deras vinylsektion.

Ordersida är när jag har lagt föremål i varukorgen kommer in på deras "check-out" sektion.

För att analysera laddningstiden använde jag mig av "LOAD" parametern i Dev-tools.

Resultat
-----------------------

Dokumentera dina resultat från din studie. Berätta vad du kom fram till, vilka resultat du hittade och observerade.

Denna veckan kan tre tabeller i markdown vara på sin plats.

| Skivbutiken   | Antal filer  | Mängd data.       | Laddningstid  |
|---------------|--------------|-------------------|---------------|
| Förstasidan   | 211 filer    |  6 MB             | 4.75 sekunder |
| Produktsidan  | 215 filer    |  7 MB             | 1.26 sekunder |
| Ordersida     | 233 filer    |  7.3 MB           | 0.5 sekunder  |

| Bengans       | Antal filer  | Mängd data.       | Laddningstid  |
|---------------|--------------|-------------------|---------------|
| Förstasidan   | 48 filer     |  4.2 MB           | 1.03 sekunder |
| Produktsidan  | 15 filer     |  500 KB           | 1.65 sekunder |
| Ordersida     | 22 filer     |  2.3 MB           | 0.75 sekunder |

| CDON.COM      | Antal filer  | Mängd data.       | Laddningstid  |
|---------------|--------------|-------------------|---------------|
| Förstasidan   | 41 filer     | 3 MB              |  1.5 sekunder |
| Produktsidan  | 38 filer     | 2.8 MB            |  0.5 sekunder |
| Ordersida     | 46 filer     | 4.9 MB            |  0.3 sekunder |


Analys
-----------------------

Av de tre sidorna som jag har analyserat är Skivbutiken.com den med överlägeset flest filer. Detta ger antagligen effekt direkt på förstasidan som tar längst tid att ladda. Både Bengans och CDON.COM är mer snarlika när det handlar om antalet filer som laddas, vilken även bör reflektera i deras laddningstider samt mängden data som användaren tar emot. Man undrar vad Skivbutiken behöver ha så många filer för att hålla en webbshop uppe? Möjligtvis är det att det är mer "grafik" och mer animationer på deras hemsidor som gör att fler filer behövs. Dock bör antalet filer kunna komprimeras i färre filer för att skapa en mer hållbar hemsida i avseende på datamängden.

Detta reflekteras även i sidornas potentiella koldioxutsläpp: CDON.COM med deras förstasida släpper ut 0.4425 g CO2 per sidladdning, Bengans 0.6125 g CO2 per sidladdning och sen Skivbutiken.com med absolut störst värde av de tre: 0.885 g CO2 per sidladdning. Med andra ord så ser vi en direkt koppling mellan antalet filer och mängden data som en hemsida behöver ladda med vilket avtryck det gör på klimatet. Med andra ord är det både negativt ur ett hållbarhetstänk när det handlar om klimatet. Men det går även att konstatera att detta är även dåligt för användare och företaget; Om en sida tar för lång tid på sig att ladda och upplevs seg ökar även risken att användaren tröttnar och köper sin produkt på en annan hemsida, vilket i sin tur gör att företaget går miste om en potentiell kund.

Den största lärdomen från denna övning har varit att det är möjligt att begränsa klimatavtrycket med, antagligen, ganska effektiv och lätt utförd programmering som minskar antalet filer som användaren tar emot på webbsidor. Det finns lagar på EU-nivå kring att större datacenter ska övervaka och rapportera sin enerigprestenda, och i Frankrike finns en lag (REEN-lagen), som ställer krav på internetoperatörer redovisar koldoixavtryck för dataanvändning.  

I Sverige har vi myndigheten för digital förvaltning (Digg), som analyserar digitaliseringen klimat- och miljöeffekter men det saknas bindande föreskrifter på hur myndigheter och företags webbplatser ska arbeta med detta. Med andra ord finns här uttrymme för lagstiftning som på något vis begränsar mängden data webbsidor behöver för att fungera. En annan lösning hade varit att skapa incitament som subventioner eller bidrag till de företag som lyckas skapa effektiva och hållbara sidor ur ett enerigperspektiv. 