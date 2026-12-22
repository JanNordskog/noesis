export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: "Är det här IQ-testet verkligen gratis?",
    a: "Ja, helt gratis. Du får ditt fullständiga uppskattade IQ och en översikt per kategori i samma stund som du är klar. Det finns ingen registrering, inget krav på e-post och ingen betalning någonstans. Många ”gratis” IQ-sajter låter dig göra ett långt test och kräver sedan 200 kronor för att visa resultatet – det gör vi aldrig.",
  },
  {
    q: "Får jag svar och förklaring till uppgifterna?",
    a: "Ja. När du har lämnat in kan du gå igenom alla 30 uppgifterna och se vad du svarade, vad som är rätt och varför. Facit är gratis, precis som resultatet.",
  },
  {
    q: "Måste jag skapa ett konto eller uppge min e-post?",
    a: "Nej. Du kan göra testet och se hela resultatet utan konto, e-postadress eller betalkort. Testet räknas ut i din webbläsare, och dina svar lämnar aldrig din enhet.",
  },
  {
    q: "Hur räknas IQ-poängen ut?",
    a: "Var och en av de 30 uppgifterna har en svårighetsvikt. Ditt viktade resultat placeras på den vanliga IQ-skalan, som har medelvärdet 100 och standardavvikelsen 15. Det betyder att ungefär 68 % får mellan 85 och 115. Vi förklarar hela metoden på vår metodsida.",
  },
  {
    q: "Hur tillförlitligt är ett IQ-test på nätet?",
    a: "Ett test på nätet som det här ger en rimlig uppskattning, men det ersätter inte ett kliniskt genomfört, individuellt normerat test (som WAIS) hos en psykolog. Se ditt resultat som en rolig och användbar ögonblicksbild med en verklig felmarginal – inte en diagnos.",
  },
  {
    q: "Vilka uppgifter finns med i testet?",
    a: "Fem typer: abstrakt resonemang (visuella mönster i Raven-stil), talserier, verbala analogier, logisk slutledning och rumsligt resonemang. De visuella delarna är ”kulturneutrala”, vilket betyder att de inte beror på språk eller skolgång, så testet fungerar bra oavsett bakgrund.",
  },
  {
    q: "Hur lång tid tar testet?",
    a: "Ungefär 20–30 minuter. Det finns en mjuk gräns på 30 minuter eftersom prestation under tidspress är en del av det IQ-test mäter, men du kan arbeta i din egen takt och gå tillbaka till uppgifter innan du lämnar in.",
  },
  {
    q: "Vad är ett bra IQ-resultat?",
    a: "Resultat från 90 till 110 räknas som genomsnittliga – det är där de flesta hamnar. 110–119 är över medel, 120–129 är klart över, och 130+ är de översta ~2 % som används som gräns av föreningar som Mensa. Kom ihåg att de allra flesta ligger kring medel, och det är helt normalt.",
  },
  {
    q: "Kan jag göra om testet?",
    a: "Absolut, så många gånger du vill. Tänk på att resultatet kan stiga lite vid nya försök när du redan har sett uppgifterna (en övningseffekt), så det första försöket är oftast mest rättvisande.",
  },
];
