# Reflektion kmom06

Vecka 6 har fokuserat på lära oss att programmera in en AI-chattbot och även läsa Design Systems och Atomic Design kapitlet i boken. 

## Vilken nytta ser du med Design Systems och Atomic Design?

Fördelen med Design Systems och Atomic Design är att det ger oss ett ramverk. Det går att designa saker utifrån ramverk och Atomic Design är ett av det. En nytta av Atomic Design är att vi kan återanvända komponenter. Ett exempel i boken är t.ex. om vi skapar en snygg knapp så kan vi återanvända den istället för att skapa en ny varje gång. Att bryta ner uppgifter, metoder och funktioner, i separata komponenter gör koden även lättare att underhålla förnya om man ska ändra något eller felsöka. 

Har vi fler olika flikar på hemsidan kan vi även få till samma utseende på t.ex. formulär, meny och knappar. Enhetlighet på en hemsida gör den även mer professionell och lättare att känna igen (tänk typ Adlibris, allt är rött och vitt och delar gränssnitt). T.ex. om du vill ändra designen på knappen ska du ändra grundkomponenten istället för att ändra varje knapp. Lätt att underhålla med andra ord!

Det finns även en effektiviseringsaspekt i detta. Om saker är lätta att underhålla och felsöka så kostar det även mindre för företag att ändra saker, vilket minskar utvecklingstid. På lång sikt kan företag spara mycket pengar på detta tillvägagångsätt. Genom att samtliga utvecklare använder samma ramverk så blir det även lättare att samarbeta i större projekt. Enhetliga knappar, formulär och design gör att samarbeten är enklare att etablera då alla arbetar utifrån samma tillvägagångsätt.

Vi har pratat en hel del hållbarhet i denna kurs ur en miljömässig aspekt, och även här kan man flika in med att atomic design, och skapandet av komponenter med ett specifikt syfte, gör att vi kan uppnå en större nivå av DRY. Genom att vi har färre rader kod att exekvera genom komponenterna så gör det även att mindre energi och data går åt, vilket är skonsamt för miljön. Bra!

Med andra ord finns det flera fördelar med Atomic Design. Genom att utgå från användarens behov och använda komponenterna som verktyg för en bättre användarupplevelse.

## Upplever du API sättet att kommunicera med OpenAI's LLMs som ett sätt som öppnar möjligheter för dig som webbprogrammerare?

Det finns ett par självklara fördelar med att integrera OpenAI's LLMs på vår webbsida. Jag får gå direkt till AI-chattten som vi har implementerat. Den kan användas istället för en FAQ-sektion på vår hemsida med frågor som användare ofta ställer.  Med vår AI så kan den svara direkt på allt som webbshoppen har att erbjuda och vad den inte har att erbjuda. 

Den största fördelen går tillbara till det jag nämnde om DRY och återanvändbarhet i reflektionen ovan: Genom att flera utvecklare kan använda samma API-anrop och sedan anpassa funktionaliteten till våra respektive hemsidor så kan vi alla anpassa det efter våra ändamål. Det går att dra paralleller och likheter till det vi har lärt oss i C#-kursen med abstrakta klasser, interface och bas/subklasser. Genom att vår basklass (API:et) erbjuder vissa funktioner kan vi sedan anpassa till våra egna applikationer (subklasser), så slipper vi programmera det från grunden varje gång utan vi kan återanvända det. Bra! Jämförelsen med C# är inte direkt överförbar men ändå bra att kunna använda en viss basfunktionalitet om och om igen och anpassa det efter specifika ändamål.


## Vilken är din TIL (Today I Learned) för detta kmom?

Ett par TIL faktiskt!

1. Att man kan skicka meddelanden till en extern AI-tjänst, få tillbaka ett svar och visa direkt på min webbplats.
2. Fortsätt kapsla in kod i egen komponent och återanvända den på olika sidor --> Både cart-product.js och chat-window.js går att återanvända på flera hemsidor genom att importera dem. Detta går hand i hand med atomic design där vi delar upp vår kod och funktionalitet i tydliga, avgränsade komponenter som går dem lätta att återanvända och underhålla. Man slipper få massa onödig kod som vi inte vill återanvända genom att inkapsla koden tydligt.


## Vilken är din ITCIL (In This Course I Learned) för kursen som helhet?

Min största lärdom från kursen är nog att programmering handlar mer än bara att få kod att fungera. Saker och ting ska se bra ut för användarnen, och det är inte jag som är användaren.

En viktig insikt är att jag inte är användaren av min egen produkt. Det spelar ingen roll hur logisk eller snygg jag själv tycker en lösning är om inte användaren förstår hur den ska användas. Man behöver tänka på funktionalitet, designmönster och tillgänglighet när man bygger funktionaliteten.

Något annat är även bra är att man inte behöver uppfinna hjulet på nytt. Genom att använda externa tjänster som API.et och att skapa att återanvändbara komponenter kan vi bygga mer avancerade lösningar utan att behöva skapa det själv från grunden.  En annan sak är att design  och programmering går hanad i hand. Färger, struktur och designmönster är inte bara dekokration utan det påverkas användaren starkt. Att hitta design och struktur och form på olika hemsidor har varit en bra övning för att se vad som är inne just nu. 

Sammanfattningsvis har kursen gett mig en bredare syn på webbprogrammering. i Webtec så fokuserade vi väldigt mycket på det rent tekniska till att även fundera på varför jag bygger ut det, vem som ska använda det och hur jag ska skapa en hållbar, användarvänlig och underhållbar lösning.