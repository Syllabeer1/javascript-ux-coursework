JavaScript på Webben
=======================

I denna rapport har jag undersökt webbplatsen Skivbutiken.com med avseende på mängden Javascript som laddas

Urval
-----------------------

Jag valde webbplatsen skivbutiken.com av två skäl; Dels så ska vi skapa en webshop där vi säljer musik men sen är det även en hemsida jag har handlat mycket på över åren så den kändes relevant.

Jag valde förstasidan, genre sidan och populärt på Spotify-sidan.

Metod
-----------------------

Jag använde nätverksfilen i Firefox och laddade om utan cache för de tre sidor jag har valt ut enligt urvalet. Jag valde cookie-samtycke för samtliga sidor. Jag använde även Resources för samtliga sidor.

Resultat
-----------------------

Dokumentera dina resultat från din studie. Berätta vad du kom fram till, vilka resultat du hittade och observerade. Resultaten är ungefärliga efter 10 försök på varje sida.

|               | Antal filer  | Mängd JavaScript  | Laddningstid  |
|---------------|--------------|-------------------|---------------|
| Förstasidan   | 187          | 1,436 kB / 7,584 kB transferred                  |   Load: 924 ms            |
| Genresidan    | 67           | 4.0 kB / 536 kB transferred                 |       Load: 510 ms        |
| Populärt      | 67           | 6.1 kB / 451 kB transferred                  |  Load: 439 ms             |



Analys
-----------------------

Det är ganska mycket Javascriptfiler som laddas in. Man kanske hade kunnat samla filerna till färre javascriptfiler med tanke på vilken begränsad funktionalitet som webbsidan erbjuder. De har även väldigt
konstigt namn som skulle göra det svårt att felsöka ifall något inte fungerar. Webbsidan laddar ändå relativt snabbt och det är endast förstasidan som överskriver 1mb.
