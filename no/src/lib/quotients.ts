// All text for the self-assessments in this language. Translate the strings only;
// the logic is in ./quotient-score.
import type { Quotient, QuotientKey } from "./quotient-score";

export const TEXT = {
  home: "Hjem",
  overviewPath: "/sju-intelligenser",
  overviewName: "Syv intelligenser",
  badge: "Egenvurdering",
  statementCount: "12 utsagn",
  duration: "2–3 min",
  tryAlso: "Prøv også:",
  take: (code: string) => `Ta ${code}-testen`,
  noTimeLimit: "Ingen tidsgrense",
  private: "Svarene blir på enheten din",
  honesty:
    "Dette er en egenvurdering til ettertanke, ikke en utprøvd psykologisk test som en IQ-test. Det finnes ingen sammenligningsgruppe. Du får en prosent av høyeste mulige sum, regnet ut fra dine egne svar.",
  start: "Start egenvurderingen",
  question: "Hvor ofte stemmer dette for deg?",
  progress: (n: number, total: number) => `Utsagn ${n} av ${total}`,
  scale: ["Aldri", "Sjelden", "Noen ganger", "Ofte", "Nesten alltid"],
  back: "Tilbake",
  next: "Neste",
  finish: "Se resultatet",
  keyboardHint: "Tastatur: 1 til 5 svarer, Enter går videre. Piltastene bytter svar når et svar er markert, ellers blar de.",
  percent: (n: number) => `${n} %`,
  resultTitle: (code: string) => `Din ${code}-profil`,
  resultMeaning: "av høyeste mulige sum på dine egne svar",
  facetsTitle: "Tre deler",
  tipTitle: (facet: string) => `Et tips for «${facet}»`,
  tipTitleEven: "Et tips",
  share: "Del egenvurderingen",
  shareText: (code: string) => `Jeg prøvde en kort egenvurdering av ${code} hos Noēsis. Prøv den du også:`,
  shareNote: "Lenken går til startsiden for egenvurderingen. Resultatet ditt følger ikke med.",
  copied: "Lenke kopiert!",
  restart: "Ta den på nytt",
  nextAssessment: (code: string) => `Neste: ${code}`,
  iqTest: "Ta IQ-testen",
  seeOverview: "Se alle syv",
  questionsTitle: "Spørsmål og svar",
  profileTitle: "Profilen din",
  profileIntro:
    "Her ser du egenvurderingene du har fullført i denne nettleserøkten. Prosentene bygger på dine egne svar og sammenligner deg ikke med andre.",
  profileNotDone: "Ikke tatt ennå",
  profileAgain: "Se resultatet",
  profileStart: "Start",
  profileIqTitle: "IQ måles for seg",
  profileIqText:
    "IQ-testen har oppgaver med riktige svar. Resultatet kan derfor ikke settes på samme akse som egenvurderingene.",
};

export const QUOTIENTS: Record<QuotientKey, Quotient> = {
  eq: {
    code: "EQ",
    name: "Emosjonell intelligens",
    short: "Å kjenne igjen følelser hos deg selv og tenke deg om før du reagerer.",
    looksAt: "Hvordan du merker, forstår og håndterer egne følelser",
    metaTitle: "EQ-test: gratis test i emosjonell intelligens",
    metaDescription:
      "Gratis EQ-test på norsk: 12 utsagn om følelser og reaksjoner. Se din egen profil i tre deler med en gang. En egenvurdering, uten e-post.",
    h1: "EQ-test: hvordan møter du egne følelser?",
    intro:
      "En kort test av emosjonell intelligens, slik du selv opplever den. 12 utsagn om å kjenne igjen følelser, vente med å reagere og komme deg videre.",
    bands: [
      { label: "Nedre del av skalaen", text: "Du svarer at følelsene ofte kommer brått eller er vanskelige å få tak på. Det er et vanlig sted å begynne, og navnet på følelsen er et godt første steg." },
      { label: "Midt på skalaen", text: "Du svarer at det går bra i noen situasjoner og dårligere i andre. Legg merke til når det glipper: hvem er der, og hvor sliten er du?" },
      { label: "Øvre del av skalaen", text: "Du svarer at du stort sett merker hva du føler og velger hva du gjør med det. Spør gjerne noen som kjenner deg om de ser det samme." },
    ],
    facets: [
      {
        name: "Legge merke til",
        tip: "Stopp to ganger om dagen og sett ett ord på hva du føler. Velg et mer presist ord enn «bra» eller «dårlig».",
        statements: [
          { text: "Jeg kan sette navn på det jeg føler mens det skjer." },
          { text: "Jeg merker i kroppen når irritasjonen begynner å bygge seg opp." },
          { text: "Jeg oppdager først etterpå at humøret styrte det jeg sa.", reversed: true },
          { text: "Jeg vet hva som utløste det når humøret mitt snur." },
        ],
      },
      {
        name: "Tenke før du handler",
        tip: "Lag en fast regel for deg selv: skriv gjerne det sinte svaret, men send det tidligst en time senere.",
        statements: [
          { text: "Når jeg blir sint, venter jeg litt før jeg svarer." },
          { text: "Jeg sender meldinger i affekt som jeg angrer på.", reversed: true },
          { text: "Jeg spør meg selv hva jeg vil oppnå før jeg tar opp noe vanskelig." },
          { text: "Jeg lar en dårlig dag gå ut over folk rundt meg.", reversed: true },
        ],
      },
      {
        name: "Håndtere følelsene",
        tip: "Finn én handling som pleier å roe deg, for eksempel en gåtur, og avtal med deg selv når du skal bruke den.",
        statements: [
          { text: "Når jeg er urolig, gjør jeg noe som faktisk roer meg ned." },
          { text: "Jeg klarer å gjøre jobben min selv om noe plager meg." },
          { text: "Jeg grubler på det samme i timevis uten å komme videre.", reversed: true },
          { text: "Når noe tynger meg, snakker jeg med noen om det." },
        ],
      },
    ],
    sections: [
      {
        title: "Hva er EQ?",
        paragraphs: [
          "EQ brukes om emosjonell intelligens: hvordan du oppfatter følelser, forstår dem og bruker det du vet når du handler. Forskere har studert temaet siden rundt 1990, og Daniel Golemans bok fra 1995 gjorde begrepet kjent for folk flest. Fagfolk er fortsatt uenige om hva det omfatter, og om det best måles med oppgaver eller med spørsmål om deg selv.",
        ],
      },
      {
        title: "Hva ser denne EQ-testen på?",
        paragraphs: [
          "Utsagnene handler om hverdagen. Legger du merke til følelsen mens den er der? Rekker du å tenke før du svarer? Har du noe å gjøre når det stormer? De tre delene henger sammen, men kan godt være ulike hos samme person. Noen vet nøyaktig hva de føler og sender likevel den sinte meldingen.",
        ],
      },
      {
        title: "Hvordan skiller EQ seg fra IQ?",
        paragraphs: [
          "En IQ-test gir deg oppgaver med ett riktig svar, og resultatet sammenlignes med en fordeling. Her finnes ingen fasit. Du forteller hvordan du selv oppfører deg, og tallet viser bare hvor på skalaen svarene dine havnet. Derfor kan du ikke legge de to tallene sammen eller si at det ene er høyere enn det andre.",
        ],
      },
      {
        title: "Slik leser du resultatet",
        paragraphs: [
          "Svarer du «noen ganger» på alt, får du 50 %. Et høyere tall betyr at du oftere kjenner deg igjen i atferd som pleier å gjøre følelser lettere å leve med. Se mer på de tre delene enn på totalen. Forskjellen mellom dem sier ofte mest om hvor du kan begynne. Tar du testen på nytt om noen uker, sammenligner du bare med deg selv.",
        ],
      },
      {
        title: "Hva testen ikke kan si",
        paragraphs: [
          "Den kan ikke si hvordan andre opplever deg, om du er flinkere enn naboen eller om noe er galt. Dagsformen påvirker svarene. Den egner seg ikke til ansettelser eller til å vurdere andre. Har følelsene gjort hverdagen tung over tid, bør du snakke med fastlegen eller en psykolog.",
        ],
      },
    ],
    faq: [
      { q: "Kan jeg få en EQ-skår som 120?", a: "Ikke her. Et slikt tall krever en sammenligningsgruppe, og det har vi ikke. Du får en prosent av høyeste mulige sum på dine egne svar." },
      { q: "Kan emosjonell intelligens øves opp?", a: "Vaner som å sette ord på følelser og vente før du svarer kan øves på. Hvor mye det endrer deg, varierer fra person til person, og denne testen kan ikke måle det sikkert." },
      { q: "Hvor lang tid tar testen?", a: "De fleste bruker to til tre minutter. Det er ingen tidsgrense, og du kan gå tilbake og endre svar før du ser resultatet." },
    ],
  },

  sq: {
    code: "SQ",
    name: "Sosial intelligens",
    short: "Å lese folk og stemningen i et rom, og få en gruppe til å fungere.",
    looksAt: "Hvordan du leser andre og opptrer sammen med dem",
    metaTitle: "Test av sosial intelligens (SQ): gratis og kort",
    metaDescription:
      "Gratis test av sosial intelligens: 12 utsagn om å lese rommet, fange opp ubehag og fungere i grupper. Egenvurdering med resultat med en gang.",
    h1: "SQ-test: leser du rommet?",
    intro:
      "En kort test av sosial intelligens (SQ), basert på hva du selv gjør sammen med andre. 12 utsagn om å fange opp signaler, tilpasse deg og ta med folk.",
    bands: [
      { label: "Nedre del av skalaen", text: "Du svarer at sosiale situasjoner ofte er vanskelige å lese eller krevende å stå i. Å stille ett spørsmål mer enn du pleier er en enkel måte å øve på." },
      { label: "Midt på skalaen", text: "Du svarer at du fanger opp en del, men ikke alltid handler på det. Kjente og ukjente grupper kan gi ganske ulike opplevelser." },
      { label: "Øvre del av skalaen", text: "Du svarer at du ofte ser hva som foregår og gjør noe med det. Sjekk av og til tolkningen din med den det gjelder, for også gode gjetninger bommer." },
    ],
    facets: [
      {
        name: "Lese signaler",
        tip: "I neste møte kan du velge ett øyeblikk til å se deg rundt: hvem vil si noe, og hvem har meldt seg ut?",
        statements: [
          { text: "Jeg legger merke til når noen i gruppen blir ukomfortable." },
          { text: "Jeg hører på tonen om «det går fint» betyr noe annet." },
          { text: "Jeg snakker lenge før jeg oppdager at folk har mistet interessen.", reversed: true },
          { text: "Når jeg kommer inn i et rom, fanger jeg opp stemningen." },
        ],
      },
      {
        name: "Møte den andre",
        tip: "Gjenta med egne ord det den andre sa før du svarer med ditt eget syn.",
        statements: [
          { text: "Jeg stiller spørsmål for å forstå hva den andre mener." },
          { text: "Jeg avbryter folk før de er ferdige.", reversed: true },
          { text: "Jeg tilpasser måten jeg forklarer på til den jeg snakker med." },
          { text: "Jeg tenker på mitt eget svar mens den andre fortsatt snakker.", reversed: true },
        ],
      },
      {
        name: "Være i gruppe",
        tip: "Se etter den som har sagt minst, og spør rett ut hva vedkommende tenker.",
        statements: [
          { text: "Jeg slipper til folk som ikke har fått sagt noe." },
          { text: "Når to i en gruppe er uenige, hjelper jeg dem å høre hverandre." },
          { text: "Jeg tar kontakt med den som står alene." },
          { text: "Jeg trekker meg unna når stemningen blir anspent.", reversed: true },
        ],
      },
    ],
    sections: [
      {
        title: "Hva er sosial intelligens?",
        paragraphs: [
          "Sosial intelligens, ofte kalt SQ, handler om å forstå andre og opptre klokt sammen med dem. Psykologen Edward Thorndike brukte uttrykket allerede i 1920, og forskere har arbeidet med det siden. Det er likevel vanskelig å avgrense mot personlighet, erfaring og vanlig folkeskikk. Forkortelsen SQ er mest i bruk utenfor fagmiljøene.",
        ],
      },
      {
        title: "Hva ser denne testen på?",
        paragraphs: [
          "Først om du fanger opp det som ikke sies: en lukket kroppsholdning, et kort svar, en latter som kommer for sent. Deretter om du gir den andre plass og tilpasser deg. Til slutt hva du gjør i en gruppe, der det ofte trengs at noen slipper til den stille eller blir stående når det butter.",
          "Å være sosialt oppmerksom er ikke det samme som å være utadvendt. En rolig person kan se svært mye, og en pratsom person kan overse det meste.",
        ],
      },
      {
        title: "Forskjellen fra IQ",
        paragraphs: [
          "IQ-testen ber deg finne mønstre og trekke slutninger alene, med fasit. Sosiale situasjoner har sjelden fasit, og denne siden tester deg ikke i sanntid. Den samler bare din egen vurdering av hva du pleier å gjøre.",
        ],
      },
      {
        title: "Slik bruker du resultatet",
        paragraphs: [
          "Prosenten viser hvor mye av høyeste mulige sum svarene dine ga. Velg den laveste delen og prøv tipset i en helt vanlig situasjon, for eksempel i lunsjen. Vil du vite hvordan du faktisk virker, må du spørre noen som ser deg i flere ulike sammenhenger.",
        ],
      },
      {
        title: "Begrensninger",
        paragraphs: [
          "Vi kan ikke se deg sammen med andre. Kultur, språk, hørsel og hvor trygg du er i gruppen påvirker hvordan slike utsagn oppleves. Et lavt tall er ikke tegn på en diagnose, og et høyt tall er ingen garanti for at folk liker å samarbeide med deg.",
        ],
      },
    ],
    faq: [
      { q: "Er jeg sosialt intelligent hvis jeg trives i store selskaper?", a: "Ikke nødvendigvis. Testen spør om du legger merke til andre og tar hensyn til dem, ikke om du liker å være sosial." },
      { q: "Hva er forskjellen på SQ og EQ?", a: "Grovt sagt handler EQ-testen her om dine egne følelser, mens SQ handler om andre mennesker og samspillet mellom dere. I forskningen overlapper begrepene." },
      { q: "Kan jeg ta testen på vegne av en annen?", a: "Vi fraråder det. Utsagnene er laget for egne erfaringer, og gjetninger om en annen kan lett bli en merkelapp." },
    ],
  },

  aq: {
    code: "AQ",
    name: "Motgangsevne",
    short: "Å tåle nederlag og usikkerhet, hente deg inn og prøve en ny vei.",
    looksAt: "Hvordan du møter nederlag, usikkerhet og brå endringer",
    metaTitle: "AQ-test: hvordan takler du motgang?",
    metaDescription:
      "Gratis AQ-test om motgang: 12 utsagn om nederlag, usikkerhet og å bytte strategi. Se din profil i tre deler med en gang. En egenvurdering.",
    h1: "AQ-test: hva gjør du når det butter?",
    intro:
      "AQ står her for «adversity quotient», eller motgangsevne. 12 utsagn om hva du gjør når planen ryker, svaret drøyer eller noe går galt.",
    bands: [
      { label: "Nedre del av skalaen", text: "Du svarer at motgang ofte setter deg ut en god stund. Det kan også bety at du har hatt mye å stå i. Start med det minste steget du kan ta." },
      { label: "Midt på skalaen", text: "Du svarer at du kommer deg videre, men at noen typer motgang sitter lenger i. Se om det er nederlagene, uvissheten eller omleggingen som koster mest." },
      { label: "Øvre del av skalaen", text: "Du svarer at du oftest henter deg inn og finner en ny vei. Pass på at det ikke blir til at du aldri ber om hjelp." },
    ],
    facets: [
      {
        name: "Hente deg inn",
        tip: "Etter et nederlag: skriv ned én ting som var din å påvirke, og én som ikke var det.",
        statements: [
          { text: "Etter et nederlag er jeg i gang igjen innen rimelig tid." },
          { text: "Én feil ødelegger hele dagen for meg.", reversed: true },
          { text: "Jeg skiller mellom det som gikk galt, og hva jeg er verdt." },
          { text: "Når jeg får avslag, prøver jeg på nytt." },
        ],
      },
      {
        name: "Stå i uvisshet",
        tip: "Del en bekymring i to lister: det du kan gjøre noe med i dag, og det som må vente. Gjør én ting fra den første.",
        statements: [
          { text: "Jeg klarer å ta neste steg før jeg har alle svarene." },
          { text: "Mens jeg venter på et svar, får jeg lite annet gjort.", reversed: true },
          { text: "Når noe uventet skjer, finner jeg først ut hva jeg faktisk vet." },
          { text: "Jeg ser for meg det verste utfallet og blir sittende fast i det.", reversed: true },
        ],
      },
      {
        name: "Bytte strategi",
        tip: "Før du prøver for tredje gang, skriv ned hva du skal gjøre annerledes.",
        statements: [
          { text: "Når en plan ryker, lager jeg en ny." },
          { text: "Jeg gjentar samme framgangsmåte selv om den ikke virker.", reversed: true },
          { text: "Jeg ber om råd når jeg har stått fast en stund." },
          { text: "Etter at noe har gått galt, finner jeg ut hva jeg vil gjøre annerledes." },
        ],
      },
    ],
    sections: [
      {
        title: "Hva betyr AQ?",
        paragraphs: [
          "AQ er et populært begrep fra litteratur om ledelse og arbeidsliv på slutten av 1990-tallet. Det brukes om hvordan folk møter hindringer. Selve forkortelsen er ikke et etablert psykologisk mål. Beslektede temaer, som mestring og motstandskraft, forskes det derimot mye på.",
          "Obs: AQ brukes også om et spørreskjema om autistiske trekk. Denne testen har ingenting med autisme å gjøre.",
        ],
      },
      {
        title: "Tre sider av å tåle motgang",
        paragraphs: [
          "Å hente seg inn handler om tiden etter smellen. Å stå i uvisshet handler om dagene før du vet hvordan det går. Å bytte strategi handler om hva du gjør annerledes. Noen reiser seg fort, men løper rett i samme vegg. Andre tenker seg godt om, men sliter med å vente. Derfor viser resultatet hver del for seg.",
        ],
      },
      {
        title: "AQ og IQ",
        paragraphs: [
          "IQ-testen viser hvordan du løser avgrensede oppgaver der og da. Den sier lite om hva du gjør uken etter et avslag. Egenvurderingen her spør om nettopp det, men bygger bare på det du husker og velger å svare.",
        ],
      },
      {
        title: "Hvordan tolke tallet",
        paragraphs: [
          "100 % betyr at du har valgt det mest robuste svaret på alle tolv utsagn, ikke at motgang preller av. 50 % tilsvarer «noen ganger» på alt. Tenk på en bestemt periode mens du svarer, for eksempel det siste halvåret. Da blir svarene mindre preget av hvordan du helst vil være.",
        ],
      },
      {
        title: "Hva den ikke fanger opp",
        paragraphs: [
          "Hvor tung motgangen er, hvor mye støtte du har og hva som står på spill, betyr mye for hvordan det går. Det vet testen ingenting om. Et lavt tall er derfor ingen karakter på viljestyrken din. Står du i noe som blir for tungt, snakk med noen du stoler på eller med fastlegen.",
        ],
      },
    ],
    faq: [
      { q: "Er AQ det samme som motstandskraft?", a: "De ligger nær hverandre. Motstandskraft er et fagbegrep, mens AQ er en populær merkelapp. Denne testen måler ingen av delene på faglig vis, men hjelper deg å tenke gjennom egne vaner." },
      { q: "Er dette AQ-testen for autisme?", a: "Nei. Autismeskjemaet heter også AQ, men handler om noe helt annet. Lurer du på autisme, ta det opp med fastlegen." },
      { q: "Blir resultatet lagret noe sted?", a: "Svarene ligger i nettleserøkten på enheten din, så du kan laste siden på nytt. De sendes ikke til oss, og de forsvinner når du lukker fanen." },
    ],
  },

  mq: {
    code: "MQ",
    name: "Moralsk intelligens",
    short: "Å vurdere hva du bør gjøre, ikke bare hva du kan gjøre.",
    looksAt: "Hvordan du vurderer rettferdighet, ansvar og grenser",
    metaTitle: "MQ-test: moralsk intelligens, en egenvurdering",
    metaDescription:
      "Gratis MQ-test: 12 utsagn om rettferdighet, ansvar for feil og egne grenser i hverdagen. En egenvurdering til ettertanke, med resultat straks.",
    h1: "MQ-test: gjør du det du mener er rett?",
    intro:
      "MQ brukes om moralsk intelligens. 12 utsagn om hverdagsvalg der det du kan gjøre, ikke alltid er det du bør gjøre.",
    caution:
      "Folk flest vurderer sin egen moral vennlig. Prøv å tenke på bestemte hendelser, ikke på hvem du ønsker å være.",
    bands: [
      { label: "Nedre del av skalaen", text: "Du svarer at valgene ofte tas av vanen eller det som er enklest der og da. At du svarer så åpent, er et godt utgangspunkt for å se nærmere på én situasjon." },
      { label: "Midt på skalaen", text: "Du svarer at du ofte handler etter det du mener, men ikke når det koster. Tenk gjennom hvilke situasjoner som gjør det vanskeligst." },
      { label: "Øvre del av skalaen", text: "Du svarer at du oftest veier inn andre, står for feil og holder grenser. Husk at egne svar om moral lett blir snille, så spør gjerne noen som tør å være uenig." },
    ],
    facets: [
      {
        name: "Rettferdighet",
        tip: "Før du bestemmer noe som angår andre, spør deg: ville jeg syntes dette var greit hvis jeg var dem?",
        statements: [
          { text: "Jeg tenker over hvem som blir berørt før jeg tar et valg." },
          { text: "Jeg gir andre æren for det de har bidratt med." },
          { text: "Jeg er mildere mot venner enn mot andre som gjør det samme.", reversed: true },
          { text: "Jeg hører begge sider før jeg bestemmer hvem som har rett." },
        ],
      },
      {
        name: "Ansvar",
        tip: "Neste gang du gjør en feil, si den høyt tidlig, i én setning uten forklaring.",
        statements: [
          { text: "Jeg sier fra om egne feil før noen andre oppdager dem." },
          { text: "Jeg pynter på sannheten for å slippe ubehag.", reversed: true },
          { text: "Jeg holder det jeg har lovet, også når det har blitt upraktisk." },
          { text: "Når noe går galt, peker jeg på andres del før min egen.", reversed: true },
        ],
      },
      {
        name: "Grenser",
        tip: "Bestem på forhånd hva du ikke vil være med på, og øv på en kort setning du kan bruke.",
        statements: [
          { text: "Jeg sier nei til noe jeg mener er galt, selv om andre blir med." },
          { text: "Jeg sier fra når noen blir behandlet dårlig." },
          { text: "Jeg gjør ting mot bedre vitende for å bli likt.", reversed: true },
          { text: "Jeg spør om lov før jeg bruker noe som tilhører andre." },
        ],
      },
    ],
    sections: [
      {
        title: "Hva menes med MQ?",
        paragraphs: [
          "MQ er en populær forkortelse for moralsk intelligens: evnen til å se at et valg har en moralsk side, vurdere den og handle etter det. Forskere studerer moralsk resonnering og moralsk atferd, men MQ er ikke en anerkjent måleenhet. Det finnes heller ingen enighet om ett riktig moralsk standpunkt i vanskelige saker.",
          "Derfor spør vi ikke hva du mener om store stridsspørsmål. Vi spør om vaner de fleste kjenner igjen som rimelige.",
        ],
      },
      {
        title: "Rettferdighet, ansvar og grenser",
        paragraphs: [
          "Den første delen handler om å ta med andre i regnestykket og behandle like tilfeller likt. Den andre om hva du gjør når det er du som har bommet. Den tredje om å si stopp, enten det gjelder egne handlinger eller noe du ser.",
        ],
      },
      {
        title: "Hvorfor dette ikke er en IQ-test",
        paragraphs: [
          "Du kan resonnere skarpt og likevel velge det som gagner deg selv. En IQ-test gir poeng for riktige løsninger på logiske oppgaver. Her finnes ingen fasit og ingen rangering av mennesker, bare dine egne svar om hva du pleier å gjøre.",
        ],
      },
      {
        title: "Les resultatet med et snev av tvil",
        paragraphs: [
          "De fleste liker å se seg selv som rettferdige og ærlige, og det trekker tallet oppover. Et nyttig grep er å ta for seg ett utsagn du svarte «nesten alltid» på, og lete etter siste gang det ikke stemte. Delen med lavest prosent er et forslag til hvor du kan se etter først.",
        ],
      },
      {
        title: "Hva testen ikke kan avgjøre",
        paragraphs: [
          "Den kan ikke si om du er et godt menneske. Den kan ikke brukes til å vurdere søkere, ansatte eller en partner. Situasjonen, presset og hva det koster å gjøre det rette, endrer atferd på måter tolv utsagn ikke får med seg.",
        ],
      },
    ],
    faq: [
      { q: "Kan man måle moral?", a: "Ikke som en lengde eller en vekt. Forskere undersøker sider av moralsk vurdering og atferd, men en kort nettest kan bare hjelpe deg å reflektere." },
      { q: "Hva om jeg svarer slik jeg vet er «riktig»?", a: "Da får du et høyt tall som ikke forteller deg noe. Ingen andre ser svarene, så du tjener mest på å svare slik det faktisk var sist." },
      { q: "Hvorfor er noen utsagn snudd?", a: "Fire av tolv beskriver noe du helst bør gjøre sjelden. De teller motsatt vei, slik at det ikke lønner seg å velge samme svar hele veien." },
    ],
  },

  pq: {
    code: "PQ",
    name: "Kroppslig bevissthet",
    short: "Å merke kroppens signaler, håndtere stress og hente deg inn.",
    looksAt: "Hvordan du merker slitenhet, møter stress og får hvile",
    metaTitle: "PQ-test: merker du kroppens signaler?",
    metaDescription:
      "Gratis PQ-test: 12 utsagn om kroppens signaler, stress og hvile i hverdagen. En egenvurdering til ettertanke, ikke helseråd. Resultat straks.",
    h1: "PQ-test: lytter du til kroppen?",
    intro:
      "PQ brukes her om fysisk selvinnsikt, ikke styrke eller kondisjon. 12 utsagn om å merke slitenhet, håndtere stress og få hentet deg inn.",
    caution:
      "Dette er ikke helseråd og ingen medisinsk vurdering. Har du plager som varer, eller er bekymret, bør du kontakte lege.",
    bands: [
      { label: "Nedre del av skalaen", text: "Du svarer at signalene ofte blir oversett eller at pausene ryker. Velg én liten vane, for eksempel et fast tidspunkt for å legge bort skjermen." },
      { label: "Midt på skalaen", text: "Du svarer at du har noen gode vaner som glipper i travle perioder. Tenk på hva som forsvinner først når det koker." },
      { label: "Øvre del av skalaen", text: "Du svarer at du oftest merker hva du trenger og gjør plass til det. Det kan være verdt å skrive ned hva som virker, til travlere tider." },
    ],
    facets: [
      {
        name: "Merke signaler",
        tip: "Ta et halvt minutt midt på dagen og sjekk skuldre, kjeve, pust og sult.",
        statements: [
          { text: "Jeg merker at jeg er sliten før jeg er helt tom." },
          { text: "Jeg oppdager at jeg er sulten eller tørst først når jeg har fått hodepine.", reversed: true },
          { text: "Jeg legger merke til når jeg spenner skuldre eller kjeve." },
          { text: "Jeg vet hvordan stress pleier å kjennes i kroppen min." },
        ],
      },
      {
        name: "Møte stress",
        tip: "Når dagen er full, stryk eller flytt én ting før du begynner, ikke etter at du er utslitt.",
        statements: [
          { text: "Når presset øker, tar jeg korte pauser." },
          { text: "Jeg presser meg videre lenge etter at kroppen har sagt stopp.", reversed: true },
          { text: "Jeg rydder i planene når det blir for mye." },
          { text: "Jeg beveger meg i løpet av dagen for å få ut uro." },
        ],
      },
      {
        name: "Hente deg inn",
        tip: "Sett en alarm for når kvelden skal begynne å roe seg, ikke bare for når du skal stå opp.",
        statements: [
          { text: "Jeg setter av nok tid til søvn." },
          { text: "Jeg blir sittende med skjermen selv om jeg burde sove.", reversed: true },
          { text: "Etter en krevende periode planlegger jeg roligere dager." },
          { text: "Jeg fyller fridagene helt opp med plikter.", reversed: true },
        ],
      },
    ],
    sections: [
      {
        title: "Hva er PQ?",
        paragraphs: [
          "PQ står gjerne for «physical quotient». Det er et populært uttrykk uten fast definisjon. Noen bruker det om fysisk form. Her mener vi noe smalere: om du legger merke til hvordan kroppen har det, og om du gjør noe med det.",
          "Søvn, stress og restitusjon forskes det mye på, men det gir ikke PQ status som et etablert mål.",
        ],
      },
      {
        title: "Dette spør egenvurderingen om",
        paragraphs: [
          "Signalene kommer ofte før du rekker å tenke over dem: tung konsentrasjon, stram nakke, kort lunte. Delen om stress spør hva du gjør mens det står på. Delen om å hente seg inn spør om søvn, skjerm og fridager. Ingen av utsagnene handler om vekt, utseende eller hvor fort du løper.",
        ],
      },
      {
        title: "Til forskjell fra IQ",
        paragraphs: [
          "IQ-testen gir oppgaver med fasit. PQ-testen har ingen. Den gjengir din egen opplevelse av vanene dine. Er du trøtt den dagen du tar IQ-testen, kan det påvirke hvordan du gjør det, men tallene herfra kan ikke brukes til å korrigere IQ-resultatet.",
        ],
      },
      {
        title: "Slik kan du bruke tallet",
        paragraphs: [
          "Se på den laveste av de tre delene og velg én endring som er så liten at du tror du får den til en travel uke. Skift, små barn, omsorgsoppgaver og sykdom begrenser hva man kan velge. Et lavt tall kan like gjerne fortelle noe om livssituasjonen som om deg.",
        ],
      },
      {
        title: "Når testen ikke er nok",
        paragraphs: [
          "Den kan ikke vurdere helsen din, finne årsaken til tretthet eller si om søvnen din er god nok. Vedvarende utmattelse, smerter, søvnproblemer eller andre plager skal du ta opp med lege. Ved akutt sykdom ringer du 113.",
        ],
      },
    ],
    faq: [
      { q: "Måler PQ-testen kondisjon eller styrke?", a: "Nei. Du kan være godt trent og likevel overse at du er utslitt. Testen handler om oppmerksomhet og vaner." },
      { q: "Jeg har alltid lite energi. Hva betyr resultatet?", a: "Det kan ikke forklare hvorfor. Lite energi som varer, bør undersøkes av lege, uansett hva du får her." },
      { q: "Hvor ofte kan jeg ta testen?", a: "Så ofte du vil. Et par uker mellom hver gang kan gjøre det lettere å se om en ny vane faktisk har festet seg." },
    ],
  },

  tq: {
    code: "TQ",
    name: "Teknisk intelligens",
    short: "Å lære ny teknologi, finne feil og tilpasse deg nye systemer.",
    looksAt: "Hvordan du lærer ukjente systemer og feilsøker",
    metaTitle: "TQ-test: hvor lett lærer du ny teknologi?",
    metaDescription:
      "Gratis TQ-test: 12 utsagn om å lære ny teknologi, feilsøke og venne seg til nye systemer. En egenvurdering med resultat med en gang.",
    h1: "TQ-test: hvordan møter du ny teknologi?",
    intro:
      "TQ brukes om teknisk intelligens. 12 utsagn om hva du gjør når appen er ny, skriveren streiker eller jobben bytter system.",
    bands: [
      { label: "Nedre del av skalaen", text: "Du svarer at ny teknologi ofte gir motstand. Det handler gjerne mer om trygghet og øving enn om anlegg. Prøv deg fram der ingenting kan gå tapt." },
      { label: "Midt på skalaen", text: "Du svarer at du får til en del, men at noe stopper deg. Se om det er starten, feilsøkingen eller omstillingen som er tyngst." },
      { label: "Øvre del av skalaen", text: "Du svarer at du oftest finner ut av ukjente ting på egen hånd. Å forklare det rolig til andre er en god neste øvelse." },
    ],
    facets: [
      {
        name: "Lære nytt",
        tip: "Gi deg selv ti minutter med et nytt verktøy og én konkret oppgave, før du ser en veiledning.",
        statements: [
          { text: "Jeg prøver meg fram når jeg møter et ukjent program." },
          { text: "Jeg utsetter å ta i bruk nye verktøy så lenge jeg kan.", reversed: true },
          { text: "Jeg leter opp en veiledning når jeg trenger å forstå noe teknisk." },
          { text: "Jeg kjenner igjen ting fra andre systemer og bruker det på nytt." },
        ],
      },
      {
        name: "Feilsøke",
        tip: "Skriv ned hva du forventet og hva som skjedde. Endre så bare én ting om gangen.",
        statements: [
          { text: "Når noe slutter å virke, tester jeg én mulig årsak om gangen." },
          { text: "Jeg leser feilmeldingen før jeg gjør noe annet." },
          { text: "Jeg trykker på alt mulig og håper at feilen forsvinner.", reversed: true },
          { text: "Jeg overlater problemet til andre med en gang.", reversed: true },
        ],
      },
      {
        name: "Omstille deg",
        tip: "Når et system endres, velg de tre tingene du gjør oftest og lær dem først.",
        statements: [
          { text: "Etter en stor oppdatering finner jeg snart den nye måten å gjøre ting på." },
          { text: "Jeg holder fast ved den gamle metoden selv om den nye sparer tid.", reversed: true },
          { text: "Jeg lager egne notater om ting jeg må kunne gjøre igjen." },
          { text: "Jeg kan vise en annen hvordan jeg løste et teknisk problem." },
        ],
      },
    ],
    sections: [
      {
        title: "Hva er TQ?",
        paragraphs: [
          "TQ brukes populært om hvor godt noen lærer og bruker teknologi. Det er ikke et etablert begrep i psykologien, og folk legger ulike ting i det. Digital kompetanse, som skoler og arbeidsliv ofte snakker om, dekker noe av det samme.",
        ],
      },
      {
        title: "Lære, feilsøke, omstille seg",
        paragraphs: [
          "Du trenger ikke kunne programmere for å svare. Utsagnene gjelder telefon, husholdningsapparater og systemer på jobb like mye som datamaskiner. Det vi spør om, er framgangsmåten: tør du å prøve, leter du systematisk etter feilen, og finner du deg til rette når noe endres?",
          "Kunnskap om ett bestemt program er noe annet. Den kan være stor hos en som likevel misliker alt nytt.",
        ],
      },
      {
        title: "TQ sammenlignet med IQ",
        paragraphs: [
          "Feilsøking bruker logikk, og det gjør IQ-oppgaver også. Forskjellen ligger i hvordan vi spør. IQ-testen lar deg løse oppgaver og teller riktige svar. TQ-testen lar deg beskrive vaner. Den prøver ikke om du faktisk får skriveren til å virke.",
        ],
      },
      {
        title: "Slik leser du profilen",
        paragraphs: [
          "Totalen er andelen av høyeste mulige sum. Delene viser hvor du selv opplever mest motstand. Er feilsøking lavest, kan en fast rekkefølge hjelpe. Er det omstilling, handler det kanskje om tid til å øve mer enn om evner.",
        ],
      },
      {
        title: "Forbehold",
        paragraphs: [
          "Dårlig laget programvare kan få hvem som helst til å føle seg hjelpeløs. Alder, erfaring og tilgang på opplæring spiller også inn. Resultatet bør ikke brukes til å avgjøre hvem som passer til en jobb.",
        ],
      },
    ],
    faq: [
      { q: "Må jeg være IT-kyndig for å få et høyt tall?", a: "Nei. Utsagnene handler om hvordan du går fram, ikke hva du allerede kan om bestemte verktøy." },
      { q: "Kan jeg bli bedre til feilsøking?", a: "Det kan øves på. Begynn med å endre én ting om gangen og noter hva som skjer, så slipper du å gjette på nytt neste gang." },
      { q: "Er TQ det samme som teknisk begavelse?", a: "Nei. Begavelse eller ferdigheter må prøves med oppgaver. Dette er bare din egen vurdering av vanene dine." },
    ],
  },
};
