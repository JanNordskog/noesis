// All text for the self-assessments in this language. Translate the strings only;
// the logic is in ./quotient-score.
import type { Quotient, QuotientKey } from "./quotient-score";

export const TEXT = {
  home: "Hem",
  overviewPath: "/sju-intelligenser",
  overviewName: "Sju intelligenser",
  badge: "Självskattning",
  statementCount: "12 påståenden",
  duration: "2–3 min",
  tryAlso: "Prova även:",
  take: (code: string) => `Gör ${code}-testet`,
  noTimeLimit: "Ingen tidsgräns",
  private: "Svaren stannar på din enhet",
  honesty:
    "Det här är en självskattning för eftertanke, inte ett utprövat psykologiskt test som ett IQ-test. Det finns ingen jämförelsegrupp. Du får en procentandel av högsta möjliga poäng, uträknad från dina egna svar.",
  start: "Starta självskattningen",
  question: "Hur ofta stämmer det här in på dig?",
  progress: (n: number, total: number) => `Påstående ${n} av ${total}`,
  scale: ["Aldrig", "Sällan", "Ibland", "Ofta", "Nästan alltid"],
  back: "Tillbaka",
  next: "Nästa",
  finish: "Visa resultatet",
  keyboardHint: "Tangentbord: svara med 1 till 5 och gå vidare med Enter. Piltangenterna byter svar när ett svar är markerat, annars bläddrar de.",
  percent: (n: number) => `${n} %`,
  resultTitle: (code: string) => `Din ${code}-profil`,
  resultMeaning: "av högsta möjliga poäng utifrån dina egna svar",
  facetsTitle: "Tre delar",
  tipTitle: (facet: string) => `Ett tips för ”${facet}”`,
  tipTitleEven: "Ett tips",
  share: "Dela självskattningen",
  shareText: (code: string) => `Jag testade en kort självskattning av ${code} hos Noēsis. Testa du också:`,
  shareNote: "Länken går till självskattningens startsida. Ditt resultat följer inte med.",
  copied: "Länken är kopierad!",
  restart: "Gör om den",
  nextAssessment: (code: string) => `Nästa: ${code}`,
  iqTest: "Gör IQ-testet",
  seeOverview: "Se alla sju",
  questionsTitle: "Frågor och svar",
  profileTitle: "Din profil",
  profileIntro:
    "Här ser du de självskattningar du har gjort klart under det här besöket i webbläsaren. Procenttalen bygger på dina egna svar och jämför dig inte med andra.",
  profileNotDone: "Inte gjord än",
  profileAgain: "Visa resultatet",
  profileStart: "Starta",
  profileIqTitle: "IQ mäts för sig",
  profileIqText:
    "IQ-testet har uppgifter med rätta svar. Därför går resultatet inte att lägga på samma skala som självskattningarna.",
};

export const QUOTIENTS: Record<QuotientKey, Quotient> = {
  eq: {
    code: "EQ",
    name: "Emotionell intelligens",
    short: "Att känna igen dina egna känslor och tänka efter innan du reagerar.",
    looksAt: "Hur du märker, förstår och hanterar dina egna känslor",
    metaTitle: "EQ-test gratis: testa din emotionella intelligens",
    metaDescription:
      "Gratis EQ-test på svenska: 12 påståenden om känslor och reaktioner. Se din profil i tre delar direkt. En självskattning, utan att lämna e-post.",
    h1: "EQ-test: hur möter du dina egna känslor?",
    intro:
      "Ett kort test av emotionell intelligens, så som du själv upplever den. 12 påståenden om att känna igen känslor, vänta med att reagera och komma vidare.",
    bands: [
      { label: "Nedre delen av skalan", text: "Du svarar att känslorna ofta kommer plötsligt eller är svåra att få grepp om. Det är ett vanligt ställe att börja på, och att sätta namn på känslan är ett bra första steg." },
      { label: "Mitten av skalan", text: "Du svarar att det går bra i vissa situationer och sämre i andra. Lägg märke till när det brister: vilka är där, och hur trött är du?" },
      { label: "Övre delen av skalan", text: "Du svarar att du för det mesta märker vad du känner och väljer vad du gör med det. Fråga gärna någon som känner dig om de ser samma sak." },
    ],
    facets: [
      {
        name: "Lägga märke till",
        tip: "Stanna upp två gånger om dagen och sätt ett ord på vad du känner. Välj ett mer exakt ord än ”bra” eller ”dåligt”.",
        statements: [
          { text: "Jag kan sätta namn på det jag känner medan det händer." },
          { text: "Jag märker i kroppen när irritationen börjar byggas upp." },
          { text: "Jag upptäcker först efteråt att humöret styrde det jag sa.", reversed: true },
          { text: "Jag vet vad som utlöste det när mitt humör svänger." },
        ],
      },
      {
        name: "Tänka innan du agerar",
        tip: "Gör upp en fast regel för dig själv: skriv gärna det arga svaret, men skicka det tidigast en timme senare.",
        statements: [
          { text: "När jag blir arg väntar jag en stund innan jag svarar." },
          { text: "Jag skickar meddelanden i affekt som jag sedan ångrar.", reversed: true },
          { text: "Jag frågar mig själv vad jag vill uppnå innan jag tar upp något svårt." },
          { text: "Jag låter en dålig dag gå ut över människorna omkring mig.", reversed: true },
        ],
      },
      {
        name: "Hantera känslorna",
        tip: "Hitta en sak som brukar lugna dig, till exempel en promenad, och bestäm med dig själv när du ska ta till den.",
        statements: [
          { text: "När jag är orolig gör jag något som faktiskt lugnar ner mig." },
          { text: "Jag klarar att göra mitt jobb även om något besvärar mig." },
          { text: "Jag ältar samma sak i timmar utan att komma vidare.", reversed: true },
          { text: "När något tynger mig pratar jag med någon om det." },
        ],
      },
    ],
    sections: [
      {
        title: "Vad är EQ?",
        paragraphs: [
          "EQ används om emotionell intelligens: hur du uppfattar känslor, förstår dem och använder det du vet när du agerar. Forskare har studerat ämnet sedan omkring 1990, och Daniel Golemans bok från 1995 gjorde begreppet känt för en bred publik. Forskarna är fortfarande oense om vad det omfattar och om det mäts bäst med uppgifter eller med frågor om en själv.",
        ],
      },
      {
        title: "Vad tittar det här EQ-testet på?",
        paragraphs: [
          "Påståendena handlar om vardagen. Lägger du märke till känslan medan den finns där? Hinner du tänka innan du svarar? Har du något att ta till när det stormar? De tre delarna hänger ihop, men kan mycket väl se olika ut hos en och samma person. En del vet precis vad de känner och skickar ändå det arga meddelandet.",
        ],
      },
      {
        title: "Hur skiljer sig EQ från IQ?",
        paragraphs: [
          "Ett IQ-test ger dig uppgifter med ett rätt svar, och resultatet jämförs med en fördelning. Här finns inget facit. Du berättar hur du själv brukar bete dig, och siffran visar bara var på skalan dina svar hamnade. Därför kan du inte lägga ihop de två talen eller säga att det ena är högre än det andra.",
        ],
      },
      {
        title: "Så läser du resultatet",
        paragraphs: [
          "Svarar du ”ibland” på allt får du 50 %. Ett högre tal betyder att du oftare känner igen dig i beteenden som brukar göra känslor lättare att leva med. Titta mer på de tre delarna än på totalen. Skillnaden mellan dem säger ofta mest om var du kan börja. Gör du om testet efter några veckor jämför du bara med dig själv.",
        ],
      },
      {
        title: "Vad testet inte kan säga",
        paragraphs: [
          "Det kan inte säga hur andra uppfattar dig, om du är duktigare än grannen eller om något är fel. Dagsformen påverkar svaren. Det passar inte för rekrytering eller för att bedöma andra. Har känslorna gjort vardagen tung under en längre tid bör du kontakta vårdcentralen eller en psykolog.",
        ],
      },
    ],
    faq: [
      { q: "Kan jag få en EQ-poäng som 120?", a: "Inte här. Ett sådant tal kräver en jämförelsegrupp, och det har vi inte. Du får en procentandel av högsta möjliga poäng utifrån dina egna svar." },
      { q: "Går emotionell intelligens att träna upp?", a: "Vanor som att sätta ord på känslor och vänta innan du svarar går att öva på. Hur mycket det förändrar dig varierar från person till person, och det här testet kan inte mäta det säkert." },
      { q: "Hur lång tid tar testet?", a: "De flesta behöver två till tre minuter. Det finns ingen tidsgräns, och du kan gå tillbaka och ändra svar innan du ser resultatet." },
    ],
  },

  sq: {
    code: "SQ",
    name: "Social intelligens",
    short: "Att läsa av människor och stämningen i ett rum och få en grupp att fungera.",
    looksAt: "Hur du läser av andra och beter dig tillsammans med dem",
    metaTitle: "Test i social intelligens (SQ): gratis och kort",
    metaDescription:
      "Gratis test av social intelligens: 12 påståenden om att läsa av rummet, märka obehag och fungera i grupp. En självskattning med resultat direkt.",
    h1: "SQ-test: kan du läsa av ett rum?",
    intro:
      "Ett kort test av social intelligens (SQ), utifrån vad du själv gör tillsammans med andra. 12 påståenden om att fånga signaler, anpassa dig och få med folk.",
    bands: [
      { label: "Nedre delen av skalan", text: "Du svarar att sociala situationer ofta är svåra att tolka eller jobbiga att befinna sig i. Att ställa en fråga mer än du brukar är ett enkelt sätt att öva." },
      { label: "Mitten av skalan", text: "Du svarar att du fångar upp en del, men inte alltid agerar på det. Bekanta och obekanta grupper kan ge ganska olika upplevelser." },
      { label: "Övre delen av skalan", text: "Du svarar att du ofta ser vad som pågår och gör något åt det. Stäm av din tolkning ibland med den det gäller, för även bra gissningar slår fel." },
    ],
    facets: [
      {
        name: "Läsa av signaler",
        tip: "Välj ett ögonblick på nästa möte och se dig omkring: vem vill säga något, och vem har tappat fokus?",
        statements: [
          { text: "Jag lägger märke till när någon i gruppen blir obekväm." },
          { text: "Jag hör på tonfallet om ”det är lugnt” betyder något annat." },
          { text: "Jag pratar länge innan jag upptäcker att folk har tappat intresset.", reversed: true },
          { text: "När jag kommer in i ett rum känner jag av stämningen." },
        ],
      },
      {
        name: "Möta den andra",
        tip: "Upprepa med egna ord vad den andra sa innan du svarar med din egen syn.",
        statements: [
          { text: "Jag ställer frågor för att förstå vad den andra menar." },
          { text: "Jag avbryter folk innan de har pratat klart.", reversed: true },
          { text: "Jag anpassar mitt sätt att förklara efter den jag pratar med." },
          { text: "Jag tänker på mitt eget svar medan den andra fortfarande pratar.", reversed: true },
        ],
      },
      {
        name: "Vara i grupp",
        tip: "Leta upp den som har sagt minst och fråga rakt på sak vad hen tänker.",
        statements: [
          { text: "Jag släpper fram dem som inte har fått säga något." },
          { text: "När två i en grupp är oense hjälper jag dem att lyssna på varandra." },
          { text: "Jag tar kontakt med den som står ensam." },
          { text: "Jag drar mig undan när stämningen blir spänd.", reversed: true },
        ],
      },
    ],
    sections: [
      {
        title: "Vad är social intelligens?",
        paragraphs: [
          "Social intelligens, ofta kallad SQ, handlar om att förstå andra och bete sig klokt tillsammans med dem. Psykologen Edward Thorndike använde uttrycket redan 1920, och forskare har arbetat med det sedan dess. Det är ändå svårt att avgränsa från personlighet, erfarenhet och vanligt hyfs. Förkortningen SQ används mest utanför forskarvärlden.",
        ],
      },
      {
        title: "Vad tittar det här testet på?",
        paragraphs: [
          "Först om du fångar upp det som inte sägs: en sluten kroppshållning, ett kort svar, ett skratt som kommer för sent. Sedan om du ger den andra plats och anpassar dig. Till sist vad du gör i en grupp, där det ofta behövs att någon släpper fram den tystlåtna eller står kvar när det tar emot.",
          "Att vara socialt uppmärksam är inte samma sak som att vara utåtriktad. En lugn person kan se väldigt mycket, och en pratsam person kan missa det mesta.",
        ],
      },
      {
        title: "Skillnaden mot IQ",
        paragraphs: [
          "IQ-testet ber dig att på egen hand hitta mönster och dra slutsatser, med facit. Sociala situationer har sällan något facit, och den här sidan testar dig inte i realtid. Den samlar bara din egen bedömning av vad du brukar göra.",
        ],
      },
      {
        title: "Så använder du resultatet",
        paragraphs: [
          "Procenttalet visar hur stor andel av högsta möjliga poäng dina svar gav. Välj den lägsta delen och prova tipset i en helt vanlig situation, till exempel på lunchen. Vill du veta hur du faktiskt uppfattas får du fråga någon som ser dig i flera olika sammanhang.",
        ],
      },
      {
        title: "Begränsningar",
        paragraphs: [
          "Vi kan inte se dig tillsammans med andra. Kultur, språk, hörsel och hur trygg du är i gruppen påverkar hur sådana här påståenden upplevs. Ett lågt tal är inget tecken på en diagnos, och ett högt tal är ingen garanti för att folk gillar att samarbeta med dig.",
        ],
      },
    ],
    faq: [
      { q: "Är jag socialt intelligent om jag trivs i stora sällskap?", a: "Inte nödvändigtvis. Testet frågar om du lägger märke till andra och tar hänsyn till dem, inte om du tycker om att umgås." },
      { q: "Vad är skillnaden mellan SQ och EQ?", a: "Grovt sett handlar EQ-testet här om dina egna känslor, medan SQ handlar om andra människor och samspelet mellan er. I forskningen överlappar begreppen." },
      { q: "Kan jag göra testet åt någon annan?", a: "Det avråder vi från. Påståendena är gjorda för egna erfarenheter, och gissningar om någon annan kan lätt bli en etikett." },
    ],
  },

  aq: {
    code: "AQ",
    name: "Förmåga att hantera motgångar",
    short: "Att klara nederlag och osäkerhet, återhämta dig och prova en ny väg.",
    looksAt: "Hur du möter nederlag, osäkerhet och plötsliga förändringar",
    metaTitle: "AQ-test: hur hanterar du motgångar?",
    metaDescription:
      "Gratis AQ-test om motgångar: 12 påståenden om nederlag, osäkerhet och att byta strategi. Se din profil i tre delar direkt. En självskattning.",
    h1: "AQ-test: vad gör du när det tar emot?",
    intro:
      "AQ står här för ”adversity quotient”, förmågan att hantera motgångar. 12 påståenden om vad du gör när planen spricker, svaret dröjer eller något går fel.",
    bands: [
      { label: "Nedre delen av skalan", text: "Du svarar att motgångar ofta sätter dig ur spel en bra stund. Det kan också betyda att du har haft mycket att stå i. Börja med det minsta steget du kan ta." },
      { label: "Mitten av skalan", text: "Du svarar att du tar dig vidare, men att vissa slags motgångar sitter kvar längre. Se om det är nederlagen, ovissheten eller omställningen som kostar mest." },
      { label: "Övre delen av skalan", text: "Du svarar att du oftast återhämtar dig och hittar en ny väg. Se bara till att det inte blir så att du aldrig ber om hjälp." },
    ],
    facets: [
      {
        name: "Återhämta dig",
        tip: "Efter ett nederlag: skriv ner en sak som du kunde påverka och en som du inte kunde påverka.",
        statements: [
          { text: "Efter ett nederlag är jag igång igen inom rimlig tid." },
          { text: "Ett enda misstag förstör hela dagen för mig.", reversed: true },
          { text: "Jag skiljer mellan det som gick fel och vad jag är värd." },
          { text: "När jag får nej försöker jag på nytt." },
        ],
      },
      {
        name: "Stå ut med ovisshet",
        tip: "Dela upp en oro i två listor: det du kan göra något åt i dag och det som får vänta. Gör en sak från den första.",
        statements: [
          { text: "Jag klarar att ta nästa steg innan jag har alla svar." },
          { text: "Medan jag väntar på ett besked får jag inte mycket annat gjort.", reversed: true },
          { text: "När något oväntat händer tar jag först reda på vad jag faktiskt vet." },
          { text: "Jag målar upp det värsta tänkbara utfallet och fastnar i det.", reversed: true },
        ],
      },
      {
        name: "Byta strategi",
        tip: "Innan du försöker en tredje gång: skriv ner vad du ska göra annorlunda.",
        statements: [
          { text: "När en plan spricker gör jag upp en ny." },
          { text: "Jag upprepar samma tillvägagångssätt fast det inte fungerar.", reversed: true },
          { text: "Jag ber om råd när jag har kört fast en stund." },
          { text: "Efter att något har gått fel tar jag reda på vad jag vill göra annorlunda." },
        ],
      },
    ],
    sections: [
      {
        title: "Vad betyder AQ?",
        paragraphs: [
          "AQ är ett populärt begrepp från litteratur om ledarskap och arbetsliv i slutet av 1990-talet. Det används om hur människor möter hinder. Själva förkortningen är inget etablerat psykologiskt mått. Besläktade ämnen, som coping och resiliens, forskas det däremot mycket om.",
          "Obs: AQ används också om ett frågeformulär om autistiska drag. Det här testet har ingenting med autism att göra.",
        ],
      },
      {
        title: "Tre sidor av att klara motgångar",
        paragraphs: [
          "Att återhämta sig handlar om tiden efter smällen. Att stå ut med ovisshet handlar om dagarna innan du vet hur det går. Att byta strategi handlar om vad du gör annorlunda. En del reser sig snabbt men springer rakt in i samma vägg. Andra tänker efter ordentligt men har svårt att vänta. Därför visar resultatet varje del för sig.",
        ],
      },
      {
        title: "AQ och IQ",
        paragraphs: [
          "IQ-testet visar hur du löser avgränsade uppgifter här och nu. Det säger inte mycket om vad du gör veckan efter ett avslag. Den här självskattningen frågar om just det, men bygger bara på det du minns och väljer att svara.",
        ],
      },
      {
        title: "Så tolkar du talet",
        paragraphs: [
          "100 % betyder att du har valt det mest motståndskraftiga svaret på alla tolv påståenden, inte att motgångar rinner av dig. 50 % motsvarar ”ibland” på allt. Tänk på en bestämd period när du svarar, till exempel det senaste halvåret. Då färgas svaren mindre av hur du helst vill vara.",
        ],
      },
      {
        title: "Vad testet inte fångar",
        paragraphs: [
          "Hur svår motgången är, hur mycket stöd du har och vad som står på spel betyder mycket för hur det går. Det vet testet ingenting om. Ett lågt tal är därför inget betyg på din viljestyrka. Står du i något som blir för tungt, prata med någon du litar på eller med vårdcentralen.",
        ],
      },
    ],
    faq: [
      { q: "Är AQ samma sak som resiliens?", a: "De ligger nära varandra. Resiliens är ett vetenskapligt begrepp, medan AQ är en populär etikett. Det här testet mäter ingetdera på vetenskapligt vis, men hjälper dig att tänka igenom dina egna vanor." },
      { q: "Är det här AQ-testet för autism?", a: "Nej. Autismformuläret heter också AQ, men handlar om något helt annat. Funderar du över autism, ta upp det med vårdcentralen." },
      { q: "Sparas resultatet någonstans?", a: "Svaren ligger i webbläsarsessionen på din enhet, så att du kan ladda om sidan. De skickas inte till oss, och de försvinner när du stänger fliken." },
    ],
  },

  mq: {
    code: "MQ",
    name: "Moralisk intelligens",
    short: "Att väga vad du bör göra, inte bara vad du kan göra.",
    looksAt: "Hur du bedömer rättvisa, ansvar och gränser",
    metaTitle: "MQ-test: moralisk intelligens, självskattning",
    metaDescription:
      "Gratis MQ-test: 12 påståenden om rättvisa, ansvar för misstag och egna gränser i vardagen. En självskattning för eftertanke, med resultat direkt.",
    h1: "MQ-test: gör du det du tycker är rätt?",
    intro:
      "MQ används om moralisk intelligens. 12 påståenden om vardagsval där det du kan göra inte alltid är det du bör göra.",
    caution:
      "De flesta bedömer sin egen moral välvilligt. Försök tänka på bestämda händelser, inte på vem du önskar vara.",
    bands: [
      { label: "Nedre delen av skalan", text: "Du svarar att valen ofta styrs av vanan eller av det som är enklast för stunden. Att du svarar så öppet är ett bra utgångsläge för att titta närmare på en situation." },
      { label: "Mitten av skalan", text: "Du svarar att du ofta handlar efter det du tycker, men inte när det kostar. Fundera över vilka situationer som gör det svårast." },
      { label: "Övre delen av skalan", text: "Du svarar att du oftast väger in andra, står för misstag och håller gränser. Kom ihåg att egna svar om moral lätt blir snälla, så fråga gärna någon som vågar säga emot." },
    ],
    facets: [
      {
        name: "Rättvisa",
        tip: "Innan du bestämmer något som berör andra, fråga dig: skulle jag tycka att det var okej om jag var de?",
        statements: [
          { text: "Jag tänker igenom vem som påverkas innan jag gör ett val." },
          { text: "Jag ger andra äran för det de har bidragit med." },
          { text: "Jag är mildare mot vänner än mot andra som gör samma sak.", reversed: true },
          { text: "Jag lyssnar på båda sidor innan jag avgör vem som har rätt." },
        ],
      },
      {
        name: "Ansvar",
        tip: "Nästa gång du gör ett misstag, säg det högt och tidigt, i en mening utan förklaring.",
        statements: [
          { text: "Jag säger till om mina egna misstag innan någon annan upptäcker dem." },
          { text: "Jag friserar sanningen för att slippa obehag.", reversed: true },
          { text: "Jag håller vad jag har lovat, även när det har blivit opraktiskt." },
          { text: "När något går fel pekar jag på andras del före min egen.", reversed: true },
        ],
      },
      {
        name: "Gränser",
        tip: "Bestäm i förväg vad du inte vill vara med på, och öva in en kort mening som du kan använda.",
        statements: [
          { text: "Jag säger nej till något jag tycker är fel, även om andra hänger på." },
          { text: "Jag säger ifrån när någon blir illa behandlad." },
          { text: "Jag gör saker mot bättre vetande för att bli omtyckt.", reversed: true },
          { text: "Jag frågar om lov innan jag använder något som tillhör andra." },
        ],
      },
    ],
    sections: [
      {
        title: "Vad menas med MQ?",
        paragraphs: [
          "MQ är en populär förkortning för moralisk intelligens: förmågan att se att ett val har en moralisk sida, bedöma den och handla därefter. Forskare studerar moraliska resonemang och moraliskt beteende, men MQ är inget erkänt mått. Det råder inte heller enighet om en enda rätt moralisk ståndpunkt i svåra frågor.",
          "Därför frågar vi inte vad du tycker i stora stridsfrågor. Vi frågar om vanor som de flesta känner igen som rimliga.",
        ],
      },
      {
        title: "Rättvisa, ansvar och gränser",
        paragraphs: [
          "Den första delen handlar om att räkna med andra och behandla lika fall lika. Den andra om vad du gör när det är du som har gjort fel. Den tredje om att säga stopp, vare sig det gäller dina egna handlingar eller något du ser.",
        ],
      },
      {
        title: "Varför det här inte är ett IQ-test",
        paragraphs: [
          "Du kan resonera skarpt och ändå välja det som gynnar dig själv. Ett IQ-test ger poäng för rätta lösningar på logiska uppgifter. Här finns inget facit och ingen rangordning av människor, bara dina egna svar om vad du brukar göra.",
        ],
      },
      {
        title: "Läs resultatet med en nypa salt",
        paragraphs: [
          "De flesta vill gärna se sig själva som rättvisa och ärliga, och det drar talet uppåt. Ett användbart grepp är att ta ett påstående där du svarade ”nästan alltid” och leta efter senaste gången det inte stämde. Delen med lägst procent är ett förslag på var du kan leta först.",
        ],
      },
      {
        title: "Vad testet inte kan avgöra",
        paragraphs: [
          "Det kan inte säga om du är en bra människa. Det kan inte användas för att bedöma sökande, anställda eller en partner. Situationen, pressen och vad det kostar att göra det rätta förändrar beteendet på sätt som tolv påståenden inte får med.",
        ],
      },
    ],
    faq: [
      { q: "Går det att mäta moral?", a: "Inte som en längd eller en vikt. Forskare undersöker sidor av moraliska bedömningar och beteenden, men ett kort test på nätet kan bara hjälpa dig att reflektera." },
      { q: "Vad händer om jag svarar så som jag vet är ”rätt”?", a: "Då får du ett högt tal som inte säger dig något. Ingen annan ser svaren, så du vinner mest på att svara så som det faktiskt var senast." },
      { q: "Varför är en del påståenden omvända?", a: "Fyra av tolv beskriver något du helst bör göra sällan. De räknas åt motsatt håll, så att det inte lönar sig att välja samma svar hela vägen." },
    ],
  },

  pq: {
    code: "PQ",
    name: "Kroppsmedvetenhet",
    short: "Att märka kroppens signaler, hantera stress och återhämta dig.",
    looksAt: "Hur du märker trötthet, möter stress och får vila",
    metaTitle: "PQ-test: märker du kroppens signaler?",
    metaDescription:
      "Gratis PQ-test: 12 påståenden om kroppens signaler, stress och vila i vardagen. En självskattning för eftertanke, inte hälsoråd. Resultat direkt.",
    h1: "PQ-test: lyssnar du på kroppen?",
    intro:
      "PQ står här för fysisk självkännedom, inte styrka eller kondition. 12 påståenden om att märka trötthet, hantera stress och hinna återhämta dig.",
    caution:
      "Det här är inte hälsoråd och ingen medicinsk bedömning. Har du besvär som håller i sig, eller är orolig, bör du kontakta vården.",
    bands: [
      { label: "Nedre delen av skalan", text: "Du svarar att signalerna ofta blir förbisedda eller att pauserna ryker. Välj en liten vana, till exempel en fast tid för att lägga undan skärmen." },
      { label: "Mitten av skalan", text: "Du svarar att du har några bra vanor som brister i stressiga perioder. Fundera på vad som försvinner först när det kör ihop sig." },
      { label: "Övre delen av skalan", text: "Du svarar att du oftast märker vad du behöver och ger plats för det. Det kan vara värt att skriva ner vad som fungerar, inför mer hektiska tider." },
    ],
    facets: [
      {
        name: "Märka signaler",
        tip: "Ta en halv minut mitt på dagen och känn efter i axlar och käke, hur du andas och om du är hungrig.",
        statements: [
          { text: "Jag märker att jag är trött innan jag är helt slut." },
          { text: "Jag upptäcker att jag är hungrig eller törstig först när jag har fått huvudvärk.", reversed: true },
          { text: "Jag lägger märke till när jag spänner axlarna eller käkarna." },
          { text: "Jag vet hur stress brukar kännas i min kropp." },
        ],
      },
      {
        name: "Möta stress",
        tip: "När dagen är full: stryk eller flytta en sak innan du börjar, inte när du redan är utmattad.",
        statements: [
          { text: "När pressen ökar tar jag korta pauser." },
          { text: "Jag pressar mig vidare långt efter att kroppen har sagt stopp.", reversed: true },
          { text: "Jag rensar i planerna när det blir för mycket." },
          { text: "Jag rör på mig under dagen för att få ur mig oron." },
        ],
      },
      {
        name: "Återhämta dig",
        tip: "Ställ ett alarm för när kvällen ska börja varva ner, inte bara för när du ska gå upp.",
        statements: [
          { text: "Jag avsätter tillräckligt med tid för sömn." },
          { text: "Jag blir sittande framför skärmen fast jag borde sova.", reversed: true },
          { text: "Efter en krävande period planerar jag in lugnare dagar." },
          { text: "Jag fyller mina lediga dagar till brädden med måsten.", reversed: true },
        ],
      },
    ],
    sections: [
      {
        title: "Vad är PQ?",
        paragraphs: [
          "PQ brukar stå för ”physical quotient”. Det är ett populärt uttryck utan fast definition. En del använder det om fysisk form. Här menar vi något smalare: om du lägger märke till hur kroppen mår och om du gör något åt det.",
          "Sömn, stress och återhämtning forskas det mycket om, men det gör inte PQ till ett etablerat mått.",
        ],
      },
      {
        title: "Det här frågar självskattningen om",
        paragraphs: [
          "Signalerna kommer ofta innan du hinner tänka på dem: trög koncentration, stel nacke, kort stubin. Delen om stress frågar vad du gör medan den pågår. Delen om återhämtning frågar om sömn, skärm och lediga dagar. Inget av påståendena handlar om vikt, utseende eller hur fort du springer.",
        ],
      },
      {
        title: "Till skillnad från IQ",
        paragraphs: [
          "IQ-testet ger uppgifter med facit. PQ-testet har inget. Det återger din egen bild av dina vanor. Är du utsliten den dag du gör IQ-testet kan det påverka hur det går, men talen härifrån kan inte användas för att korrigera IQ-resultatet.",
        ],
      },
      {
        title: "Så kan du använda talet",
        paragraphs: [
          "Titta på den lägsta av de tre delarna och välj en förändring som är så liten att du tror att du klarar den en stressig vecka. Skiftarbete, småbarn, omsorgsansvar och sjukdom begränsar vad man kan välja. Ett lågt tal kan lika gärna säga något om livssituationen som om dig.",
        ],
      },
      {
        title: "När testet inte räcker",
        paragraphs: [
          "Det kan inte bedöma din hälsa, hitta orsaken till trötthet eller säga om din sömn är tillräckligt bra. Långvarig utmattning, smärta, sömnproblem eller andra besvär ska du ta upp med en läkare. Vid akut sjukdom ringer du 112.",
        ],
      },
    ],
    faq: [
      { q: "Mäter PQ-testet kondition eller styrka?", a: "Nej. Du kan vara vältränad och ändå missa att du är utsliten. Testet handlar om uppmärksamhet och vanor." },
      { q: "Jag har alltid lite energi. Vad betyder resultatet?", a: "Det kan inte förklara varför. Energibrist som håller i sig bör undersökas av en läkare, oavsett vad du får här." },
      { q: "Hur ofta kan jag göra testet?", a: "Så ofta du vill. Ett par veckor mellan gångerna kan göra det lättare att se om en ny vana verkligen har satt sig." },
    ],
  },

  tq: {
    code: "TQ",
    name: "Teknisk intelligens",
    short: "Att lära dig ny teknik, hitta fel och ställa om till nya system.",
    looksAt: "Hur du lär dig okända system och felsöker",
    metaTitle: "TQ-test: hur lätt lär du dig ny teknik?",
    metaDescription:
      "Gratis TQ-test: 12 påståenden om att lära sig ny teknik, felsöka och vänja sig vid nya system. En självskattning som ger resultat direkt.",
    h1: "TQ-test: hur möter du ny teknik?",
    intro:
      "TQ används om teknisk intelligens. 12 påståenden om vad du gör när appen är ny, skrivaren strejkar eller jobbet byter system.",
    bands: [
      { label: "Nedre delen av skalan", text: "Du svarar att ny teknik ofta bjuder motstånd. Det handlar oftast mer om trygghet och övning än om fallenhet. Prova dig fram där inget kan gå förlorat." },
      { label: "Mitten av skalan", text: "Du svarar att du får till en del, men att något bromsar dig. Se om det är starten, felsökningen eller omställningen som är tyngst." },
      { label: "Övre delen av skalan", text: "Du svarar att du oftast reder ut okända saker på egen hand. Att lugnt förklara för andra är en bra nästa övning." },
    ],
    facets: [
      {
        name: "Lära nytt",
        tip: "Ge dig själv tio minuter med ett nytt verktyg och en konkret uppgift innan du tittar på en guide.",
        statements: [
          { text: "Jag provar mig fram när jag stöter på ett okänt program." },
          { text: "Jag skjuter på att börja använda nya verktyg så länge jag kan.", reversed: true },
          { text: "Jag letar upp en guide när jag behöver förstå något tekniskt." },
          { text: "Jag känner igen saker från andra system och använder dem igen." },
        ],
      },
      {
        name: "Felsöka",
        tip: "Skriv ner vad du väntade dig och vad som hände. Ändra sedan bara en sak i taget.",
        statements: [
          { text: "När något slutar fungera testar jag en möjlig orsak i taget." },
          { text: "Jag läser felmeddelandet innan jag gör något annat." },
          { text: "Jag klickar på allt möjligt och hoppas att felet försvinner.", reversed: true },
          { text: "Jag lämnar över problemet till någon annan direkt.", reversed: true },
        ],
      },
      {
        name: "Ställa om",
        tip: "När ett system ändras, välj de tre saker du gör oftast och lär dig dem först.",
        statements: [
          { text: "Efter en stor uppdatering hittar jag snart det nya sättet att göra saker på." },
          { text: "Jag håller fast vid den gamla metoden fast den nya sparar tid.", reversed: true },
          { text: "Jag gör egna anteckningar om sådant jag måste kunna göra igen." },
          { text: "Jag kan visa någon annan hur jag löste ett tekniskt problem." },
        ],
      },
    ],
    sections: [
      {
        title: "Vad är TQ?",
        paragraphs: [
          "TQ används populärt om hur bra någon lär sig och använder teknik. Det är inget etablerat begrepp inom psykologin, och folk lägger olika saker i det. Digital kompetens, som skola och arbetsliv ofta pratar om, täcker en del av samma sak.",
        ],
      },
      {
        title: "Lära, felsöka, ställa om",
        paragraphs: [
          "Du behöver inte kunna programmera för att svara. Påståendena gäller telefonen, hushållsapparater och system på jobbet lika mycket som datorer. Det vi frågar om är tillvägagångssättet: vågar du prova, letar du systematiskt efter felet och hittar du rätt när något ändras?",
          "Kunskap om ett visst program är något annat. Den kan vara stor hos någon som ändå ogillar allt nytt.",
        ],
      },
      {
        title: "TQ jämfört med IQ",
        paragraphs: [
          "Felsökning kräver logik, och det gör IQ-uppgifter också. Skillnaden ligger i hur vi frågar. IQ-testet låter dig lösa uppgifter och räknar rätta svar. TQ-testet låter dig beskriva vanor. Det prövar inte om du faktiskt får skrivaren att fungera.",
        ],
      },
      {
        title: "Så läser du profilen",
        paragraphs: [
          "Totalen är andelen av högsta möjliga poäng. Delarna visar var du själv upplever mest motstånd. Är felsökningen lägst kan en fast ordning hjälpa. Är det omställningen handlar det kanske mer om tid att öva än om förmåga.",
        ],
      },
      {
        title: "Förbehåll",
        paragraphs: [
          "Dåligt gjord programvara kan få vem som helst att känna sig hjälplös. Ålder, erfarenhet och tillgång till utbildning spelar också in. Resultatet bör inte användas för att avgöra vem som passar för ett jobb.",
        ],
      },
    ],
    faq: [
      { q: "Måste jag vara it-kunnig för att få ett högt tal?", a: "Nej. Påståendena handlar om hur du går till väga, inte om vad du redan kan om vissa verktyg." },
      { q: "Kan jag bli bättre på att felsöka?", a: "Det går att öva på. Börja med att ändra en sak i taget och anteckna vad som händer, så slipper du gissa på nytt nästa gång." },
      { q: "Är TQ samma sak som teknisk begåvning?", a: "Nej. Begåvning och färdigheter måste prövas med uppgifter. Det här är bara din egen bedömning av dina vanor." },
    ],
  },
};
