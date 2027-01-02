---
title: "IT 2026 i bagspejlet"
date: "2026-12-31"
description: "Det sidste år har været omfattende i tech-branchen og her er nogle af mine tanker omkring det"
language: da
projects: [eventpuffin, firebender, couch-defense]
tags: ["personal"]
---

Jeg tror at mange i tech-branchen, kan være enige med mig i, at 2026 har været helt vanvittigt af et år. Mit første job i den branche var i 1998. Så jeg har været med til Y2K (hvor alle computere skulle fejle ved årsskiftet), og der hvor dotcom-boblen bristede, og hvor jeg mistede mit job. Når det er sagt, synes jeg at forandringsmæssigt har 2026 været vildere end noget jeg har prøvet før.

Mange hatte har siddet på mit hoved i de 28 år. Webudvikler, Linux-systemadministrator, netværksadministrator, studerende på Datateknik på Aalborg Universitet og backendudvikler. De sidste mange år har jeg arbejdet primært med frontend fordi at der har efterspørgslen været. I dag arbejder jeg i en rolle som "Lead Frontend udvikler" hos en virksomhed i Aalborg. Fællesnævneren for min karriere er nok "at lære noget nyt".

### AI banker på

Det startede ret uskyldigt, med lidt ChatGPT for at slå ting op, eller skrive et par funktioner. Der kom også autocomplete i udviklingsværktøjerne, men jeg syntes at det forstyrrede mere end det gavnede.

Jeg er heldig på det punkt at min chef var tidlig på banen med AI-abonnementerne og så kunne man lige så godt prøve det af - nu når arbejdet betaler det alligevel.

Marts 2026 husker jeg som vendepunktet, hvor jeg rører mine udviklingsværktøjer mindre og mindre.

### Hvor er vi nu?

- Hele udviklingsteamet bruger AI til at kode med
- Vi leverer til produktionen flere gange om dagen
- Hver ændring får sit eget miljø som kan bruges til at teste på
- Alle udviklere har deres egen virtuelle udviklermaskine de kører AI på
- Vores issues er automatisk sorteret af en AI-bot
- Vores ændringer er automatisk læst igennem og testet i browser af AI
- Mennesker er stadig ansvarlige for de ændringer de får lavet og godkendt

### Refleksioner på arbejdspladsen

Vi er mange gange mere produktive, og vi er også lykkedes med at blive det uden ildebrand i produktionen (7, 9, 13). Ting som plejede at tage lang tid, såsom teknisk gæld og omstrukturering kan køre i en fane af sig selv mens vi arbejder på de højst prioriterede ting.

Min rolle på arbejde er nu delvis backend, frontend, infrastruktur og AI-projektleder som føles lidt mærkeligt. Jeg savner lidt den der "in the flow" hvor man kunne dykke ned i et spændende problem i flere dage og komme superglad ud på den anden side når det var løst. Man føler ikke rigtig at man har fortjent det, når agenten har estimeret opgaven til 2 uger, og løser den på 20 minutter.

Da jeg var teamlead hos en anden virksomhed hvor vi lavede et kassesystem fra bunden havde jeg det også svært med at føle mig produktiv når halvdelen af min tid gik med møder, stakeholders og andre "lederting". Nu må man indse at: **det er ok at delegere ting; og du kan stadig være stolt af det du laver**.

## Private projekter
Jeg har aldrig mødt et problem, som ikke skal løses. Så jeg har mange ting i "skuffen" som jeg har haft lyst til at lave igennem årene. Desværre er min hjerne ikke altid enig i hvilket projekt vi skulle arbejde på. Så mange af projekterne har en mappe på computeren, måske et GitHub-projekt og gik i stå på et tidspunkt hvor de mere spændende problemer var løst.

I starten af 2026 blev der prøvet lidt AI af, men resultaterne blev ikke altid som jeg havde håbet; eller blev nederen at vedligeholde. Men, jeg blev ved...

### Adblock og browsere
En weekend sad jeg på sofaen med min bærbare og tænkte på hvor nederen det er at man ikke kan blocke reklamer og tracking i vores browsere mere fordi at browserne er ejet af reklameselskaber. Efter lidt samtale med en LLM agent hvor jeg forklarer hvordan jeg kunne tænke mig at lave løsningen; men kun med henblik på at høre om det var realistisk at lave, rent teknisk.

Så siger den tilbage. "Det er det. Skal vi lave den?" 🤯
-"Ja da!". Og der byggede vi første version af [Ublproxy](https://andrioid.github.io/ublproxy) med TDD og Go.

### Templatesprog til Go
Hvorfor har Go, som ellers er et fantastisk striks programmeringssprog så svage typer til HTML? De har templates, men der er ingen hjælp at hente hvis du skriver dine variabler forkert eller prøver at bruge en templatefil som ikke eksisterer.

Det som egentlig startede ud som ønske om at bygge en language-server-protocol (LSP) til Go-templatemotoren blev til [Gastro](https://gastro.andri.dk) hvor du kan generere Go-endpoints og templates ud fra `.gastro`-filer. Inspireret af [Astro](https://astro.run), som driver den her hjemmeside.

### Familieferien blev også til et nørdeprojekt
Vi skulle af sted til Island i flere uger, og jeg kunne ikke tage mig sammen til at planlægge turen. Endte med at bygge [Vacation Planner](https://trip.andri.dk) til formålet.

Jeg har også skrevet en længere artikel om det [her](/blog/2026/vacation-planner/)

### Begivenheder - men, sammen
Jeg er medlem af Aalborg Hackathon, og har været med til at køre React-meetups i Aalborg og de værktøjer man har til rådighed for at finde de rigtige datoer og beslutte forskellige detaljer har ikke været særlig gode. Både Meetup og Doodle har valgt at gøre deres produkter værre for brugerne op til et punkt hvor jeg havde lyst til at lave mit eget.

Her er et projekt hvor jeg har i hvert fald 10+ implementationer i skuffen hvor jeg gik kold på et tidspunkt og aldrig kom i mål. Men, til sidst endte jeg med at sætte mig ned og skrive kravspecifikationer ned og så sætte AI til jobbet.

Resultatet er jeg ganske tilfreds med, i [EventPuffin](https://eventpuffin.com) hvor du kan oprette begivenheder og stille spørgsmål til dem som du vil planlægge med. Om det er en biograftur eller bryllupsfest er lige meget.

### Hvordan kører vi AI-agenter sikkert på arbejde?
Med baggrund som Linux-systemadministrator så synes jeg at der er mange ting ved AI som burde få alle mulige alarmklokker til at ringe hos dem ansvarlige for IT-sikkerhed. At give en computer i USA fuld adgang til ens maskine med krypteringsnøgler, produktionsadgang og logins kan umuligt være smart.

Jeg kom til den konklusion at vi må flytte arbejdet væk fra vores maskiner og på en virtuel server et sted. Et sted hvor der ikke er så mange hemmeligheder at komme efter. Så der lavede jeg Firebender (ikke udgivet endnu), et Go-program som styrer Firecracker på en Linux-maskine og giver udviklere adgang via en virtuel SSH-forbindelse til deres helt egen maskine. En maskine vi hurtigt kan sætte op igen, hvis der sker noget slemt der.

Der kan vi også installere standardværktøjer for alle udviklere, sætte op skills og gøre vores udviklere klare uden at bruge meget tid, eller at de skal sætte sig mere ind i det end de har lyst. Det eneste de skal vide er at `ssh me@firebender.example.com` og så logger de på maskinen.

### Computerspil, hvorfor ikke?
Mange udviklere har drømt om at lave deres eget computerspil, og da jeg sad på et hotelværelse i Luxembourg drømte jeg om et tower-defense-spil hvor op til 4 spillere kan spille sammen et spil som minder om Warcraft 3 tower-defense-spillene.

På det tidspunkt havde jeg allerede lavet en del projekter med [requirements-yaml](https://github.com/andrioid/requirements-yaml) med god succes, så jeg startede med at brainstorme spillet og kravene før en eneste linje var skrevet.

Mens vi spiste hos min kusine havde jeg den første version af [Couch Defense](https://andridk.itch.io/couch-defense) med musik, 3D-modeller og controllerunderstøttelse. Da vi kom hjem kunne min søn spille spillet mens vi børstede tænder.

### Flere mindre projekter i 2026

- Karfa: Indkøbslisteapp. Parkeret.
- ShelfHosted: En slags alt-i-en-app med local-first tanker. Parkeret.
- [&IT](https://ogit.dk): En hjemmeside mere fokuseret på det danske IT-miljø

### Så du har fået AI til at lave det hele?

Her kommer vi tilbage til lederrollen og hvornår føles det som at _vi_ har lavet noget, og hvornår får du det leveret uden at du har _deltaget_?

## Hvordan ser fremtiden ud?
Når mennesker spørger mig om "AI", så har jeg virkelig blandede følelser. Jeg føler at det aldrig har været nemmere at opfinde og levere fede løsninger. Men, jeg føler også at vi udviklere står under en kæmpe forandring lige nu.

### Vibe-kodning
Sociale medier er fyldt med mennesker som har "genskabt" et fedt spil ved at levere et enkelt dokument til en dyrere AI-model og så "færdig!". Ja, du kan absolut få AI til at tage alle beslutningerne for dig - men, så har _du_ ikke lavet det. Det er fuldstændig det samme som at outsource noget software til udlandet med en uklar beskrivelse og brokke sig over resultatet.

Ejerskab kommer med beslutninger og ansvar. Så jeg vil ikke klassificere mine projekter som "vibe coding".

### Hvorfor burde nogen købe software?

Min bror er hundetræner i Island. Han er også ved at bygge en AI-hundetræner-app og han har aldrig kodet før. Jeg var til spændende foredrag i Aalborg hvor en marketingchef fra Hydrema præsenterede deres nye salgsværktøj, lavet af Claude. Han har aldrig kodet før. Jeg synes det er pissefedt!

Selvfølgelig er det skræmmende at mennesker med mere domænekendskab lige pludselig bare kan løse deres egne problemer i stedet for at ringe efter nørderne. Men, flaskehalsen har aldrig været at _kode_ løsningerne, eller lave noget _én_ kunde synes er godt. Gode produkter laves når domæneforståelse og teknisk kompetence kommer sammen i en fantastisk brugeroplevelse og driftsikkerhed.

Vi skal stadig snakke med vores kunder. Vi skal stadig snakke med mennesker om idéer, problemer og potentielle løsninger. Iteration er stadig nøglen til en god løsning, og der synes jeg at AI-baserede løsninger kan tilbyde "et skridt frem; to tilbage" hvis du ikke holder den om ørene.

Softwarevirksomheder må fokusere på at bruge den her drivkraft til at hæve **kvaliteten** af deres produkter og samarbejde.

### Men, er du ikke træt?
Jeg har leveret rigtig meget arbejde i år; både på job, men også på mine egne projekter. Men, prisen er at jeg er konstant overstimuleret og det har en pris.

Min arbejdsplads giver os en kort lønnet gåtur per dag og det vil jeg virkelig anbefale andre at gøre. Det nytter ikke noget at svare "en mere prompt" hvis du er ved at overbelaste dit hoved. Tag en pause.

Et sidste projekt, jeg vil nævne er [Attention Span](https://github.com/andrioid/paseo-attention-span) for [Paseo](https://paseo.sh). Det har hjulpet mig, og andre på arbejde at slukke for GitHub-notifikationer og i stedet fokusere på "nu og her".

### 2027 bliver et spændende år
Der var en gang jeg altid lavede forudsigelser for det kommende år her på bloggen. Men, jeg tror det er fuldstændig umuligt at vide hvor vi lander i 2027.

Men, jeg håber at I får et godt nyt år!
