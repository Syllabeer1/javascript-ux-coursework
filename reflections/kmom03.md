# Reflektion kmom03

Denna vecka har man arbetat mycket med JavaScript kopplat till webbsidan. Puh, det börjar likna KMOM10 i Webtec :) (sarkasm). Med hjälp av övningarna ocha artiklarna har jag fått till en fungerande varukorg som man kan lägga till och ta ifrån objekt när man navigerar på hemsidan (i dettal fallet musikalbum). Det var en utmaning att få till Javascripten att fungera exakt som jag önskade men efter ett tag så tror jag det blev som tänkt. Funktioner skapades för att öka och minska antalet album en tilltänkt kund vill köpa och RenderProduct() hämtar fiffigt och dynamiskt de album som finns via API-nyckeln. 

Detta gör att koden blir återanvändbar då om vi uppdaterar API-n eller byter mot en ny API-nyckel så behöver vi inte skaffa ny kod, då uppdaterar vi vilken address som behövs för att hämta albumbeskrivningar och art. Bra!

## Vad är din största lärdom kopplat till den vi jobbat med i kursmomentet från _"8. Doing Things: Actions and Commands"_ från kurslitteraturen?

Skulle nog bryta ner det till tre saker.

1. Gör det tydligt vad användaren kan göra. Användaren ska inte gissa vilka delar av gränssnittet som går att intargera med och inte. Om du t.ex. har en färg för att interagera med knappar, se till att det är samma färg på alla knappar så att användaren inte blir förvirrad. Detta kallas affordances i boken. 

2. Använd etablerade designmönster - uppfinn inte hjulet på nytt. T.ex. använd en papperskorgikon när det är att slänga saker (eller minus-tecken i mitt fall). Använd en ikon på en varukorg för att symbolisera en varukorg är ett annat bra exempel. Om ditt mål är att så många användare som möjligt ska köpa produkter på din webbsida så är detta superviktigt.

## Upplever du att du har bra struktur i din JavaScript kod efter implementeringen av din varukorg?

Det är trevligt att all kod är separerat i specifika funktioner, t.ex. addToCart() lägger till produkter i varukorgen och namnet på funktionen avslöjar det direkt. Andra funktioner hanterar lägga till (function addToCart) och (function increaseProduct(productID)), ta bort f(unction decreaseProduct)  och uppdatering (function updateCartCount()) av antal produkter. Det gör koden lättare att läsa, förstå och felsöka om något skulle gå fel. Jag försöker göra funktionsnamnen tydliga och jag hoppas att det syns.

Det finns däremot uttrymme för mycket förbättringar. Jag skulle kunna se om jag kunde separera koden ytterligare, men vet inte riktigt hur (tips gärna!). I dagsläget saknas även funktionalitet för att faktiskt kunna köpa dessa produkter som checkout och betalningsflöde, men det är naturligt att det inte är implementerat än så länge :). Det kommer nog!

## Vilken är din TIL (Today I Learned) för detta kmom?

Jag har lärt mig att det inte räcker att få funktionaliteten att fungera rent tekniskt. Det är minst lika viktigt att fundera på hur användaren uppfattar och interagerar med funktionerna. En varukorg kan exempelvis fungera helt perfekt bakom kulisserna, men om användaren inte förstår hur man lägger till eller tar bort produktenrna så det spelar det mindre roll. Genom at använda etablerade designmönster (som minus och plus på att ta bort och lägga till respektive) och tänka på affordances, kan man skapa en bättre helhetsupplevelse för användaren.