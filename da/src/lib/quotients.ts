// All text for the self-assessments in this language. Translate the strings only;
// the logic is in ./quotient-score.
import type { Quotient, QuotientKey } from "./quotient-score";

export const TEXT = {
  home: "Forside",
  overviewPath: "/syv-intelligenser",
  overviewName: "Syv intelligenser",
  badge: "Selvvurdering",
  statementCount: "12 udsagn",
  duration: "2–3 min",
  tryAlso: "Prøv også:",
  take: (code: string) => `Tag ${code}-testen`,
  noTimeLimit: "Ingen tidsgrænse",
  private: "Dine svar bliver på din enhed",
  honesty:
    "Det her er en selvvurdering til eftertanke, ikke en afprøvet psykologisk test som en IQ-test. Der er ingen sammenligningsgruppe. Du får en procentdel af den højest mulige score, regnet ud fra dine egne svar.",
  start: "Start selvvurderingen",
  question: "Hvor tit passer det på dig?",
  progress: (n: number, total: number) => `Udsagn ${n} af ${total}`,
  scale: ["Aldrig", "Sjældent", "Nogle gange", "Ofte", "Næsten altid"],
  back: "Tilbage",
  next: "Næste",
  finish: "Se resultatet",
  keyboardHint: "Tastatur: Svar med 1 til 5, og gå videre med Enter. Piletasterne skifter svar, når et svar er markeret, ellers bladrer de.",
  percent: (n: number) => `${n} %`,
  resultTitle: (code: string) => `Din ${code}-profil`,
  resultMeaning: "af den højest mulige score ud fra dine egne svar",
  facetsTitle: "Tre dele",
  tipTitle: (facet: string) => `Et tip til »${facet}«`,
  tipTitleEven: "Et tip",
  share: "Del selvvurderingen",
  shareText: (code: string) => `Jeg har prøvet en kort selvvurdering af ${code} hos Noēsis. Prøv den også:`,
  shareNote: "Linket går til selvvurderingens startside. Dit resultat følger ikke med.",
  copied: "Linket er kopieret!",
  restart: "Tag den igen",
  nextAssessment: (code: string) => `Næste: ${code}`,
  iqTest: "Tag IQ-testen",
  seeOverview: "Se alle syv",
  questionsTitle: "Spørgsmål og svar",
  profileTitle: "Din profil",
  profileIntro:
    "Her ser du de selvvurderinger, du har gennemført i denne browsersession. Procenterne bygger på dine egne svar og sammenligner dig ikke med andre.",
  profileNotDone: "Ikke taget endnu",
  profileAgain: "Se resultatet",
  profileStart: "Start",
  profileIqTitle: "IQ måles for sig",
  profileIqText:
    "IQ-testen har opgaver med rigtige svar. Derfor kan resultatet ikke sættes på samme skala som selvvurderingerne.",
};

export const QUOTIENTS: Record<QuotientKey, Quotient> = {
  eq: {
    code: "EQ",
    name: "Følelsesmæssig intelligens",
    short: "At genkende følelser hos dig selv og tænke dig om, før du reagerer.",
    looksAt: "Hvordan du mærker, forstår og håndterer dine egne følelser",
    metaTitle: "EQ-test: gratis test af følelsesmæssig intelligens",
    metaDescription:
      "Gratis EQ-test på dansk: 12 udsagn om følelser og reaktioner. Se din egen profil i tre dele med det samme. En selvvurdering uden krav om e-mail.",
    h1: "EQ-test: hvordan møder du dine egne følelser?",
    intro:
      "En kort test af følelsesmæssig intelligens, sådan som du selv oplever den. 12 udsagn om at genkende følelser, vente med at reagere og komme videre.",
    bands: [
      { label: "Nederste del af skalaen", text: "Du svarer, at følelserne tit kommer pludseligt eller er svære at få hold på. Det er et almindeligt sted at begynde, og det at sætte navn på følelsen er et godt første skridt." },
      { label: "Midt på skalaen", text: "Du svarer, at det går godt i nogle situationer og dårligere i andre. Læg mærke til, hvornår det glipper: Hvem er der, og hvor træt er du?" },
      { label: "Øverste del af skalaen", text: "Du svarer, at du for det meste mærker, hvad du føler, og vælger, hvad du gør med det. Spørg gerne en, der kender dig, om de ser det samme." },
    ],
    facets: [
      {
        name: "At lægge mærke til",
        tip: "Stop op to gange om dagen, og sæt et ord på, hvad du føler. Vælg et mere præcist ord end »godt« eller »dårligt«.",
        statements: [
          { text: "Jeg kan sætte navn på det, jeg føler, mens det sker." },
          { text: "Jeg mærker i kroppen, når irritationen begynder at bygge sig op." },
          { text: "Jeg opdager først bagefter, at humøret styrede det, jeg sagde.", reversed: true },
          { text: "Jeg ved, hvad der udløste det, når mit humør vender." },
        ],
      },
      {
        name: "At tænke, før du handler",
        tip: "Lav en fast regel for dig selv: Skriv gerne det vrede svar, men send det tidligst en time senere.",
        statements: [
          { text: "Når jeg bliver vred, venter jeg lidt, før jeg svarer." },
          { text: "Jeg sender beskeder i affekt, som jeg fortryder.", reversed: true },
          { text: "Jeg spørger mig selv, hvad jeg vil opnå, før jeg tager noget svært op." },
          { text: "Jeg lader en dårlig dag gå ud over folk omkring mig.", reversed: true },
        ],
      },
      {
        name: "At håndtere følelserne",
        tip: "Find én ting, der plejer at berolige dig, for eksempel en gåtur, og aftal med dig selv, hvornår du skal bruge den.",
        statements: [
          { text: "Når jeg er urolig, gør jeg noget, der faktisk får mig til at falde til ro." },
          { text: "Jeg kan godt passe mit arbejde, selvom noget plager mig." },
          { text: "Jeg grubler over det samme i timevis uden at komme videre.", reversed: true },
          { text: "Når noget tynger mig, taler jeg med nogen om det." },
        ],
      },
    ],
    sections: [
      {
        title: "Hvad er EQ?",
        paragraphs: [
          "EQ bruges om følelsesmæssig intelligens: hvordan du opfatter følelser, forstår dem og bruger det, du ved, når du handler. Forskere har studeret emnet siden omkring 1990, og Daniel Golemans bog fra 1995 gjorde begrebet kendt for et bredt publikum. Fagfolk er stadig uenige om, hvad det omfatter, og om det bedst måles med opgaver eller med spørgsmål om en selv.",
        ],
      },
      {
        title: "Hvad ser denne EQ-test på?",
        paragraphs: [
          "Udsagnene handler om hverdagen. Lægger du mærke til følelsen, mens den er der? Når du at tænke, før du svarer? Har du noget at gøre, når det stormer? De tre dele hænger sammen, men kan sagtens være forskellige hos den samme person. Nogle ved præcis, hvad de føler, og sender alligevel den vrede besked.",
        ],
      },
      {
        title: "Hvordan adskiller EQ sig fra IQ?",
        paragraphs: [
          "En IQ-test giver dig opgaver med ét rigtigt svar, og resultatet sammenlignes med en fordeling. Her er der intet facit. Du fortæller, hvordan du selv opfører dig, og tallet viser kun, hvor på skalaen dine svar endte. Derfor kan du ikke lægge de to tal sammen eller sige, at det ene er højere end det andet.",
        ],
      },
      {
        title: "Sådan læser du resultatet",
        paragraphs: [
          "Svarer du »nogle gange« til det hele, får du 50 %. Et højere tal betyder, at du oftere kan genkende dig selv i en adfærd, der plejer at gøre følelser lettere at leve med. Se mere på de tre dele end på totalen. Forskellen mellem dem siger ofte mest om, hvor du kan begynde. Tager du testen igen om nogle uger, sammenligner du kun med dig selv.",
        ],
      },
      {
        title: "Hvad testen ikke kan sige",
        paragraphs: [
          "Den kan ikke sige, hvordan andre oplever dig, om du er dygtigere end naboen, eller om der er noget galt. Dagsformen påvirker svarene. Den egner sig ikke til ansættelser eller til at vurdere andre. Har følelserne gjort hverdagen tung i længere tid, bør du tale med din egen læge eller en psykolog.",
        ],
      },
    ],
    faq: [
      { q: "Kan jeg få en EQ-score som 120?", a: "Ikke her. Sådan et tal kræver en sammenligningsgruppe, og det har vi ikke. Du får en procentdel af den højest mulige score ud fra dine egne svar." },
      { q: "Kan følelsesmæssig intelligens trænes?", a: "Vaner som at sætte ord på følelser og vente, før du svarer, kan øves. Hvor meget det ændrer dig, varierer fra person til person, og denne test kan ikke måle det sikkert." },
      { q: "Hvor lang tid tager testen?", a: "De fleste bruger to til tre minutter. Der er ingen tidsgrænse, og du kan gå tilbage og ændre svar, før du ser resultatet." },
    ],
  },

  sq: {
    code: "SQ",
    name: "Social intelligens",
    short: "At aflæse folk og stemningen i et rum og få en gruppe til at fungere.",
    looksAt: "Hvordan du aflæser andre og optræder sammen med dem",
    metaTitle: "Test i social intelligens (SQ): gratis og kort",
    metaDescription:
      "Gratis test af social intelligens: 12 udsagn om at aflæse rummet, opfange ubehag og fungere i grupper. Selvvurdering med resultat med det samme.",
    h1: "SQ-test: kan du aflæse et rum?",
    intro:
      "En kort test af social intelligens (SQ), ud fra hvad du selv gør sammen med andre. 12 udsagn om at opfange signaler, tilpasse dig og få folk med.",
    bands: [
      { label: "Nederste del af skalaen", text: "Du svarer, at sociale situationer tit er svære at aflæse eller krævende at være i. At stille ét spørgsmål mere, end du plejer, er en enkel måde at øve sig på." },
      { label: "Midt på skalaen", text: "Du svarer, at du opfanger en del, men ikke altid handler på det. Kendte og ukendte grupper kan give ret forskellige oplevelser." },
      { label: "Øverste del af skalaen", text: "Du svarer, at du ofte ser, hvad der foregår, og gør noget ved det. Tjek en gang imellem din tolkning med den, det handler om, for selv gode gæt rammer ved siden af." },
    ],
    facets: [
      {
        name: "At aflæse signaler",
        tip: "Vælg et øjeblik på næste møde til at se dig omkring: Hvem vil sige noget, og hvem er stået af?",
        statements: [
          { text: "Jeg lægger mærke til, når nogen i gruppen bliver utilpasse." },
          { text: "Jeg kan høre på tonen, om »det er helt fint« betyder noget andet." },
          { text: "Jeg taler længe, før jeg opdager, at folk har mistet interessen.", reversed: true },
          { text: "Når jeg kommer ind i et rum, fornemmer jeg stemningen." },
        ],
      },
      {
        name: "At møde den anden",
        tip: "Gentag med dine egne ord, hvad den anden sagde, før du svarer med dit eget syn på sagen.",
        statements: [
          { text: "Jeg stiller spørgsmål for at forstå, hvad den anden mener." },
          { text: "Jeg afbryder folk, før de er færdige.", reversed: true },
          { text: "Jeg tilpasser den måde, jeg forklarer på, til den, jeg taler med." },
          { text: "Jeg tænker på mit eget svar, mens den anden stadig taler.", reversed: true },
        ],
      },
      {
        name: "At være i en gruppe",
        tip: "Find den, der har sagt mindst, og spørg ligeud, hvad vedkommende tænker.",
        statements: [
          { text: "Jeg giver plads til dem, der ikke har fået sagt noget." },
          { text: "Når to i en gruppe er uenige, hjælper jeg dem med at lytte til hinanden." },
          { text: "Jeg tager kontakt til den, der står alene." },
          { text: "Jeg trækker mig, når stemningen bliver anspændt.", reversed: true },
        ],
      },
    ],
    sections: [
      {
        title: "Hvad er social intelligens?",
        paragraphs: [
          "Social intelligens, ofte kaldet SQ, handler om at forstå andre og handle klogt sammen med dem. Psykologen Edward Thorndike brugte udtrykket allerede i 1920, og forskere har arbejdet med det lige siden. Det er alligevel svært at afgrænse over for personlighed, erfaring og almindelig pli. Forkortelsen SQ bruges mest uden for fagkredse.",
        ],
      },
      {
        title: "Hvad ser denne test på?",
        paragraphs: [
          "Først om du opfanger det, der ikke bliver sagt: en lukket kropsholdning, et kort svar, et grin, der kommer for sent. Dernæst om du giver den anden plads og tilpasser dig. Til sidst hvad du gør i en gruppe, hvor der tit er brug for, at nogen giver ordet til den stille eller bliver stående, når det går trægt.",
          "At være socialt opmærksom er ikke det samme som at være udadvendt. En stilfærdig person kan se rigtig meget, og en snakkesalig person kan overse det meste.",
        ],
      },
      {
        title: "Forskellen fra IQ",
        paragraphs: [
          "IQ-testen beder dig finde mønstre og drage slutninger på egen hånd, og der er et facit. Sociale situationer har sjældent et facit, og denne side tester dig ikke i realtid. Den samler kun din egen vurdering af, hvad du plejer at gøre.",
        ],
      },
      {
        title: "Sådan bruger du resultatet",
        paragraphs: [
          "Procenten viser, hvor stor en del af den højest mulige score dine svar gav. Vælg den laveste del, og prøv tippet i en helt almindelig situation, for eksempel i frokostpausen. Vil du vide, hvordan du faktisk virker på andre, må du spørge en, der ser dig i flere forskellige sammenhænge.",
        ],
      },
      {
        title: "Begrænsninger",
        paragraphs: [
          "Vi kan ikke se dig sammen med andre. Kultur, sprog, hørelse og hvor tryg du er i gruppen, påvirker, hvordan den slags udsagn opleves. Et lavt tal er ikke tegn på en diagnose, og et højt tal er ingen garanti for, at folk kan lide at samarbejde med dig.",
        ],
      },
    ],
    faq: [
      { q: "Er jeg socialt intelligent, hvis jeg trives i store selskaber?", a: "Ikke nødvendigvis. Testen spørger, om du lægger mærke til andre og tager hensyn til dem, ikke om du godt kan lide at være social." },
      { q: "Hvad er forskellen på SQ og EQ?", a: "Groft sagt handler EQ-testen her om dine egne følelser, mens SQ handler om andre mennesker og samspillet mellem jer. I forskningen overlapper begreberne." },
      { q: "Kan jeg tage testen på en andens vegne?", a: "Det fraråder vi. Udsagnene er lavet til egne erfaringer, og gæt om en anden kan let blive til en etiket." },
    ],
  },

  aq: {
    code: "AQ",
    name: "Evnen til at klare modgang",
    short: "At kunne tåle nederlag og usikkerhed, komme på benene og prøve en ny vej.",
    looksAt: "Hvordan du møder nederlag, usikkerhed og pludselige forandringer",
    metaTitle: "AQ-test: hvordan klarer du modgang?",
    metaDescription:
      "Gratis AQ-test om modgang: 12 udsagn om nederlag, usikkerhed og at skifte strategi. Se din profil i tre dele med det samme. En selvvurdering.",
    h1: "AQ-test: hvad gør du, når det går skævt?",
    intro:
      "AQ står her for »adversity quotient«, evnen til at klare modgang. 12 udsagn om, hvad du gør, når planen glipper, svaret trækker ud, eller noget går galt.",
    bands: [
      { label: "Nederste del af skalaen", text: "Du svarer, at modgang tit slår dig ud et godt stykke tid. Det kan også betyde, at du har haft meget at slås med. Begynd med det mindste skridt, du kan tage." },
      { label: "Midt på skalaen", text: "Du svarer, at du kommer videre, men at nogle slags modgang sidder længere i dig. Se, om det er nederlagene, uvisheden eller omstillingen, der koster mest." },
      { label: "Øverste del af skalaen", text: "Du svarer, at du som regel kommer på benene igen og finder en ny vej. Pas bare på, at det ikke ender med, at du aldrig beder om hjælp." },
    ],
    facets: [
      {
        name: "At komme på benene igen",
        tip: "Efter et nederlag: Skriv én ting ned, som du kunne påvirke, og én, som du ikke kunne.",
        statements: [
          { text: "Efter et nederlag er jeg i gang igen inden for rimelig tid." },
          { text: "En enkelt fejl ødelægger hele dagen for mig.", reversed: true },
          { text: "Jeg skelner mellem det, der gik galt, og hvad jeg er værd." },
          { text: "Når jeg får et afslag, prøver jeg igen." },
        ],
      },
      {
        name: "At stå i uvished",
        tip: "Del en bekymring op i to lister: det, du kan gøre noget ved i dag, og det, der må vente. Gør én ting fra den første.",
        statements: [
          { text: "Jeg kan godt tage det næste skridt, før jeg har alle svarene." },
          { text: "Mens jeg venter på et svar, får jeg ikke lavet ret meget andet.", reversed: true },
          { text: "Når der sker noget uventet, finder jeg først ud af, hvad jeg faktisk ved." },
          { text: "Jeg forestiller mig det værst mulige udfald og sidder fast i det.", reversed: true },
        ],
      },
      {
        name: "At skifte strategi",
        tip: "Før du prøver for tredje gang, så skriv ned, hvad du vil gøre anderledes.",
        statements: [
          { text: "Når en plan glipper, lægger jeg en ny." },
          { text: "Jeg gentager den samme fremgangsmåde, selvom den ikke virker.", reversed: true },
          { text: "Jeg beder om råd, når jeg har siddet fast et stykke tid." },
          { text: "Når noget er gået galt, finder jeg ud af, hvad jeg vil gøre anderledes." },
        ],
      },
    ],
    sections: [
      {
        title: "Hvad betyder AQ?",
        paragraphs: [
          "AQ er et populært begreb fra litteratur om ledelse og arbejdsliv i slutningen af 1990'erne. Det bruges om, hvordan folk møder forhindringer. Selve forkortelsen er ikke et anerkendt psykologisk mål. Beslægtede emner som coping og resiliens bliver der derimod forsket meget i.",
          "Bemærk: AQ bruges også om et spørgeskema om autistiske træk. Denne test har intet med autisme at gøre.",
        ],
      },
      {
        title: "Tre sider af at klare modgang",
        paragraphs: [
          "At komme på benene handler om tiden efter smækket. At stå i uvished handler om dagene, før du ved, hvordan det går. At skifte strategi handler om, hvad du gør anderledes. Nogle rejser sig hurtigt, men løber lige ind i den samme mur. Andre tænker sig godt om, men har svært ved at vente. Derfor viser resultatet hver del for sig.",
        ],
      },
      {
        title: "AQ og IQ",
        paragraphs: [
          "IQ-testen viser, hvordan du løser afgrænsede opgaver her og nu. Den siger ikke meget om, hvad du gør i ugen efter et afslag. Selvvurderingen her spørger netop om det, men bygger kun på det, du husker og vælger at svare.",
        ],
      },
      {
        title: "Sådan tolker du tallet",
        paragraphs: [
          "100 % betyder, at du har valgt det mest robuste svar til alle tolv udsagn, ikke at modgang preller af på dig. 50 % svarer til »nogle gange« til det hele. Tænk på en bestemt periode, mens du svarer, for eksempel det seneste halve år. Så bliver svarene mindre præget af, hvordan du helst vil være.",
        ],
      },
      {
        title: "Hvad testen ikke fanger",
        paragraphs: [
          "Hvor hård modgangen er, hvor meget støtte du har, og hvad der står på spil, betyder meget for, hvordan det går. Det ved testen intet om. Et lavt tal er derfor ikke en karakter for din viljestyrke. Står du i noget, der bliver for tungt, så tal med en, du stoler på, eller med din egen læge.",
        ],
      },
    ],
    faq: [
      { q: "Er AQ det samme som resiliens?", a: "De ligger tæt på hinanden. Resiliens er et fagbegreb, mens AQ er en populær etiket. Denne test måler ingen af delene på faglig vis, men hjælper dig med at tænke over dine egne vaner." },
      { q: "Er det her AQ-testen for autisme?", a: "Nej. Autismeskemaet hedder også AQ, men handler om noget helt andet. Er du i tvivl om autisme, så tag det op med din egen læge." },
      { q: "Bliver resultatet gemt nogen steder?", a: "Svarene ligger i browsersessionen på din enhed, så du kan genindlæse siden. De bliver ikke sendt til os, og de forsvinder, når du lukker fanen." },
    ],
  },

  mq: {
    code: "MQ",
    name: "Moralsk intelligens",
    short: "At vurdere, hvad du bør gøre, ikke kun hvad du kan gøre.",
    looksAt: "Hvordan du vurderer retfærdighed, ansvar og grænser",
    metaTitle: "MQ-test: moralsk intelligens, en selvvurdering",
    metaDescription:
      "Gratis MQ-test: 12 udsagn om retfærdighed, ansvar for fejl og egne grænser i hverdagen. En selvvurdering til eftertanke med resultat straks.",
    h1: "MQ-test: gør du det, du mener er rigtigt?",
    intro:
      "MQ bruges om moralsk intelligens. 12 udsagn om hverdagsvalg, hvor det, du kan gøre, ikke altid er det, du bør gøre.",
    caution:
      "De fleste vurderer deres egen moral venligt. Prøv at tænke på bestemte episoder, ikke på hvem du gerne vil være.",
    bands: [
      { label: "Nederste del af skalaen", text: "Du svarer, at valgene tit bliver truffet af vane eller efter, hvad der er nemmest her og nu. At du svarer så åbent, er et godt udgangspunkt for at se nærmere på én situation." },
      { label: "Midt på skalaen", text: "Du svarer, at du ofte handler efter det, du mener, men ikke når det koster noget. Tænk over, hvilke situationer der gør det sværest." },
      { label: "Øverste del af skalaen", text: "Du svarer, at du som regel tager andre med i betragtning, står ved dine fejl og holder grænser. Husk, at egne svar om moral let bliver pæne, så spørg gerne en, der tør være uenig." },
    ],
    facets: [
      {
        name: "Retfærdighed",
        tip: "Før du beslutter noget, der angår andre, så spørg dig selv: Ville jeg synes, det var i orden, hvis jeg var dem?",
        statements: [
          { text: "Jeg overvejer, hvem der bliver berørt, før jeg træffer et valg." },
          { text: "Jeg giver andre æren for det, de har bidraget med." },
          { text: "Jeg er mildere over for venner end over for andre, der gør det samme.", reversed: true },
          { text: "Jeg hører begge sider, før jeg afgør, hvem der har ret." },
        ],
      },
      {
        name: "Ansvar",
        tip: "Næste gang du laver en fejl, så sig det højt og tidligt, i én sætning uden forklaring.",
        statements: [
          { text: "Jeg siger selv til om mine fejl, før andre opdager dem." },
          { text: "Jeg pynter på sandheden for at slippe for ubehag.", reversed: true },
          { text: "Jeg holder, hvad jeg har lovet, også når det er blevet upraktisk." },
          { text: "Når noget går galt, peger jeg på andres andel før min egen.", reversed: true },
        ],
      },
      {
        name: "Grænser",
        tip: "Beslut på forhånd, hvad du ikke vil være med til, og øv dig på en kort sætning, du kan bruge.",
        statements: [
          { text: "Jeg siger nej til noget, jeg mener er forkert, selvom andre er med på det." },
          { text: "Jeg siger fra, når nogen bliver behandlet dårligt." },
          { text: "Jeg gør ting mod bedre vidende for at blive vellidt.", reversed: true },
          { text: "Jeg spørger om lov, før jeg bruger noget, der tilhører andre." },
        ],
      },
    ],
    sections: [
      {
        title: "Hvad menes der med MQ?",
        paragraphs: [
          "MQ er en populær forkortelse for moralsk intelligens: evnen til at se, at et valg har en moralsk side, vurdere den og handle derefter. Forskere studerer moralsk ræsonnement og moralsk adfærd, men MQ er ikke et anerkendt mål. Der er heller ikke enighed om ét rigtigt moralsk standpunkt i svære sager.",
          "Derfor spørger vi ikke, hvad du mener om de store stridsspørgsmål. Vi spørger om vaner, som de fleste kan genkende som rimelige.",
        ],
      },
      {
        title: "Retfærdighed, ansvar og grænser",
        paragraphs: [
          "Den første del handler om at regne andre med og behandle ens tilfælde ens. Den anden om, hvad du gør, når det er dig, der har kvajet dig. Den tredje om at sige stop, uanset om det gælder dine egne handlinger eller noget, du ser.",
        ],
      },
      {
        title: "Hvorfor det ikke er en IQ-test",
        paragraphs: [
          "Du kan ræsonnere skarpt og alligevel vælge det, der gavner dig selv. En IQ-test giver point for rigtige løsninger på logiske opgaver. Her er der intet facit og ingen rangordning af mennesker, kun dine egne svar om, hvad du plejer at gøre.",
        ],
      },
      {
        title: "Læs resultatet med et gran salt",
        paragraphs: [
          "De fleste vil gerne se sig selv som retfærdige og ærlige, og det trækker tallet opad. Et nyttigt greb er at tage et udsagn, hvor du svarede »næsten altid«, og lede efter sidste gang, det ikke passede. Delen med den laveste procent er et forslag til, hvor du kan kigge først.",
        ],
      },
      {
        title: "Hvad testen ikke kan afgøre",
        paragraphs: [
          "Den kan ikke sige, om du er et godt menneske. Den kan ikke bruges til at vurdere ansøgere, ansatte eller en partner. Situationen, presset og hvad det koster at gøre det rigtige, ændrer adfærden på måder, som tolv udsagn ikke får med.",
        ],
      },
    ],
    faq: [
      { q: "Kan man måle moral?", a: "Ikke som en længde eller en vægt. Forskere undersøger sider af moralsk vurdering og adfærd, men en kort test på nettet kan kun hjælpe dig med at reflektere." },
      { q: "Hvad hvis jeg svarer det, jeg ved er »rigtigt«?", a: "Så får du et højt tal, der ikke fortæller dig noget. Ingen andre ser svarene, så du får mest ud af at svare, som det faktisk var sidste gang." },
      { q: "Hvorfor er nogle udsagn vendt om?", a: "Fire ud af tolv beskriver noget, du helst bør gøre sjældent. De tæller den modsatte vej, så det ikke kan betale sig at vælge det samme svar hele vejen." },
    ],
  },

  pq: {
    code: "PQ",
    name: "Kropsbevidsthed",
    short: "At mærke kroppens signaler, håndtere stress og få restitueret.",
    looksAt: "Hvordan du mærker træthed, møder stress og får hvile",
    metaTitle: "PQ-test: mærker du kroppens signaler?",
    metaDescription:
      "Gratis PQ-test: 12 udsagn om kroppens signaler, stress og hvile i hverdagen. En selvvurdering til eftertanke, ikke sundhedsråd. Resultat straks.",
    h1: "PQ-test: lytter du til kroppen?",
    intro:
      "PQ står her for fysisk selvindsigt, ikke styrke eller kondition. 12 udsagn om at mærke træthed, håndtere stress og få restitueret.",
    caution:
      "Det her er ikke sundhedsråd og ingen lægelig vurdering. Har du gener, der bliver ved, eller er du bekymret, bør du kontakte din læge.",
    bands: [
      { label: "Nederste del af skalaen", text: "Du svarer, at signalerne tit bliver overset, eller at pauserne ryger. Vælg én lille vane, for eksempel et fast tidspunkt, hvor skærmen lægges væk." },
      { label: "Midt på skalaen", text: "Du svarer, at du har nogle gode vaner, som glipper i travle perioder. Tænk over, hvad der forsvinder først, når det spidser til." },
      { label: "Øverste del af skalaen", text: "Du svarer, at du som regel mærker, hvad du har brug for, og gør plads til det. Det kan være en god idé at skrive ned, hvad der virker, til travlere tider." },
    ],
    facets: [
      {
        name: "At mærke signaler",
        tip: "Brug et halvt minut midt på dagen på at tjekke skuldre, kæbe, vejrtrækning og sult.",
        statements: [
          { text: "Jeg mærker, at jeg er træt, før jeg er helt flad." },
          { text: "Jeg opdager først, at jeg er sulten eller tørstig, når jeg har fået hovedpine.", reversed: true },
          { text: "Jeg lægger mærke til, når jeg spænder i skuldrene eller kæben." },
          { text: "Jeg ved, hvordan stress plejer at føles i min krop." },
        ],
      },
      {
        name: "At møde stress",
        tip: "Når dagen er fyldt, så streg eller flyt én ting, før du går i gang, og ikke når du allerede er udkørt.",
        statements: [
          { text: "Når presset stiger, holder jeg korte pauser." },
          { text: "Jeg presser mig selv videre, længe efter at kroppen har sagt stop.", reversed: true },
          { text: "Jeg rydder ud i mine planer, når det bliver for meget." },
          { text: "Jeg bevæger mig i løbet af dagen for at komme af med uroen." },
        ],
      },
      {
        name: "At få restitueret",
        tip: "Sæt en alarm til, hvornår aftenen skal begynde at falde til ro, ikke kun til, hvornår du skal op.",
        statements: [
          { text: "Jeg sætter tid nok af til søvn." },
          { text: "Jeg bliver siddende ved skærmen, selvom jeg burde sove.", reversed: true },
          { text: "Efter en krævende periode planlægger jeg roligere dage." },
          { text: "Jeg fylder mine fridage helt op med pligter.", reversed: true },
        ],
      },
    ],
    sections: [
      {
        title: "Hvad er PQ?",
        paragraphs: [
          "PQ står som regel for »physical quotient«. Det er et populært udtryk uden en fast definition. Nogle bruger det om fysisk form. Her mener vi noget snævrere: om du lægger mærke til, hvordan kroppen har det, og om du gør noget ved det.",
          "Der bliver forsket meget i søvn, stress og restitution, men det gør ikke PQ til et anerkendt mål.",
        ],
      },
      {
        title: "Det spørger selvvurderingen om",
        paragraphs: [
          "Signalerne kommer tit, før du når at tænke over dem: svært ved at koncentrere sig, stram nakke, kort lunte. Delen om stress spørger, hvad du gør, mens det står på. Delen om restitution spørger om søvn, skærm og fridage. Ingen af udsagnene handler om vægt, udseende, eller hvor hurtigt du løber.",
        ],
      },
      {
        title: "Til forskel fra IQ",
        paragraphs: [
          "IQ-testen giver opgaver med facit. PQ-testen har intet facit. Den gengiver din egen oplevelse af dine vaner. Er du udmattet den dag, du tager IQ-testen, kan det påvirke, hvordan det går, men tallene herfra kan ikke bruges til at korrigere IQ-resultatet.",
        ],
      },
      {
        title: "Sådan kan du bruge tallet",
        paragraphs: [
          "Se på den laveste af de tre dele, og vælg én ændring, der er så lille, at du tror, du kan klare den i en travl uge. Skifteholdsarbejde, små børn, omsorgsopgaver og sygdom begrænser, hvad man kan vælge. Et lavt tal kan lige så godt fortælle noget om din livssituation som om dig.",
        ],
      },
      {
        title: "Når testen ikke er nok",
        paragraphs: [
          "Den kan ikke vurdere dit helbred, finde årsagen til træthed eller sige, om din søvn er god nok. Vedvarende udmattelse, smerter, søvnproblemer eller andre gener skal du tage op med din læge. Ved akut sygdom ringer du 112.",
        ],
      },
    ],
    faq: [
      { q: "Måler PQ-testen kondition eller styrke?", a: "Nej. Du kan være i god form og alligevel overse, at du er udkørt. Testen handler om opmærksomhed og vaner." },
      { q: "Jeg har altid lidt energi. Hvad betyder resultatet?", a: "Det kan ikke forklare hvorfor. Vedvarende mangel på energi bør undersøges hos lægen, uanset hvad du får her." },
      { q: "Hvor tit kan jeg tage testen?", a: "Så tit du vil. Et par uger imellem kan gøre det lettere at se, om en ny vane faktisk har bidt sig fast." },
    ],
  },

  tq: {
    code: "TQ",
    name: "Teknisk intelligens",
    short: "At lære ny teknologi, finde fejl og vænne dig til nye systemer.",
    looksAt: "Hvordan du lærer ukendte systemer og fejlsøger",
    metaTitle: "TQ-test: hvor let lærer du ny teknologi?",
    metaDescription:
      "Gratis TQ-test: 12 udsagn om at lære ny teknologi, fejlsøge og vænne sig til nye systemer. En selvvurdering med resultat med det samme.",
    h1: "TQ-test: hvordan møder du ny teknologi?",
    intro:
      "TQ bruges om teknisk intelligens. 12 udsagn om, hvad du gør, når appen er ny, printeren strejker, eller arbejdspladsen skifter system.",
    bands: [
      { label: "Nederste del af skalaen", text: "Du svarer, at ny teknologi tit giver bøvl. Det handler som regel mere om tryghed og øvelse end om anlæg. Prøv dig frem et sted, hvor intet kan gå tabt." },
      { label: "Midt på skalaen", text: "Du svarer, at du får en del til at lykkes, men at noget bremser dig. Se, om det er starten, fejlsøgningen eller omstillingen, der er tungest." },
      { label: "Øverste del af skalaen", text: "Du svarer, at du som regel finder ud af ukendte ting på egen hånd. At forklare det roligt til andre er en god næste øvelse." },
    ],
    facets: [
      {
        name: "At lære nyt",
        tip: "Giv dig selv ti minutter med et nyt værktøj og én konkret opgave, før du ser en vejledning.",
        statements: [
          { text: "Jeg prøver mig frem, når jeg møder et ukendt program." },
          { text: "Jeg udskyder at tage nye værktøjer i brug, så længe jeg kan.", reversed: true },
          { text: "Jeg finder en vejledning, når jeg har brug for at forstå noget teknisk." },
          { text: "Jeg genkender ting fra andre systemer og bruger det igen." },
        ],
      },
      {
        name: "At fejlsøge",
        tip: "Skriv ned, hvad du forventede, og hvad der skete. Ændr derefter kun én ting ad gangen.",
        statements: [
          { text: "Når noget holder op med at virke, tester jeg én mulig årsag ad gangen." },
          { text: "Jeg læser fejlmeddelelsen, før jeg gør noget andet." },
          { text: "Jeg trykker på alt muligt og håber, at fejlen forsvinder.", reversed: true },
          { text: "Jeg overlader problemet til andre med det samme.", reversed: true },
        ],
      },
      {
        name: "At omstille dig",
        tip: "Når et system bliver ændret, så vælg de tre ting, du gør oftest, og lær dem først.",
        statements: [
          { text: "Efter en stor opdatering finder jeg hurtigt den nye måde at gøre tingene på." },
          { text: "Jeg holder fast i den gamle metode, selvom den nye sparer tid.", reversed: true },
          { text: "Jeg laver mine egne noter om ting, jeg skal kunne gøre igen." },
          { text: "Jeg kan vise en anden, hvordan jeg løste et teknisk problem." },
        ],
      },
    ],
    sections: [
      {
        title: "Hvad er TQ?",
        paragraphs: [
          "TQ bruges populært om, hvor godt nogen lærer og bruger teknologi. Det er ikke et anerkendt begreb i psykologien, og folk lægger forskellige ting i det. Digitale kompetencer, som skoler og arbejdspladser ofte taler om, dækker noget af det samme.",
        ],
      },
      {
        title: "At lære, fejlsøge og omstille sig",
        paragraphs: [
          "Du behøver ikke kunne programmere for at svare. Udsagnene gælder telefonen, husholdningsapparater og systemer på arbejdet lige så meget som computere. Det, vi spørger om, er fremgangsmåden: Tør du prøve, leder du systematisk efter fejlen, og finder du dig til rette, når noget bliver ændret?",
          "Viden om et bestemt program er noget andet. Den kan være stor hos en, der alligevel ikke bryder sig om noget nyt.",
        ],
      },
      {
        title: "TQ sammenlignet med IQ",
        paragraphs: [
          "Fejlsøgning kræver logik, og det gør IQ-opgaver også. Forskellen ligger i, hvordan vi spørger. IQ-testen lader dig løse opgaver og tæller de rigtige svar. TQ-testen lader dig beskrive vaner. Den prøver ikke, om du faktisk kan få printeren til at virke.",
        ],
      },
      {
        title: "Sådan læser du profilen",
        paragraphs: [
          "Totalen er andelen af den højest mulige score. Delene viser, hvor du selv oplever mest modstand. Er fejlsøgning lavest, kan en fast rækkefølge hjælpe. Er det omstilling, handler det måske mere om tid til at øve sig end om evner.",
        ],
      },
      {
        title: "Forbehold",
        paragraphs: [
          "Dårligt lavet software kan få enhver til at føle sig hjælpeløs. Alder, erfaring og adgang til oplæring spiller også ind. Resultatet bør ikke bruges til at afgøre, hvem der passer til et job.",
        ],
      },
    ],
    faq: [
      { q: "Skal jeg være it-kyndig for at få et højt tal?", a: "Nej. Udsagnene handler om, hvordan du griber tingene an, ikke om hvad du allerede ved om bestemte værktøjer." },
      { q: "Kan jeg blive bedre til at fejlsøge?", a: "Det kan øves. Begynd med at ændre én ting ad gangen, og notér, hvad der sker, så slipper du for at gætte forfra næste gang." },
      { q: "Er TQ det samme som teknisk begavelse?", a: "Nej. Begavelse og færdigheder skal prøves med opgaver. Det her er kun din egen vurdering af dine vaner." },
    ],
  },
};
