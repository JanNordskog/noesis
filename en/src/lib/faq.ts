export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: "Is this IQ test really free?",
    a: "Yes. You see your estimated IQ and your score per category when you submit. We do not charge, and you do not need to sign up or give an email address.",
  },
  {
    q: "Do I get to see the answers and explanations?",
    a: "Yes. Once you submit, you can go through all 30 questions and see what you picked, which answer is correct, and why. The answers are free, just like the score.",
  },
  {
    q: "Do I need to create an account or give my email?",
    a: "No. You can take the test and see every part of your result without an account, an email address, or a credit card. The test is scored in your browser and your answers never leave your device.",
  },
  {
    q: "How is the IQ score calculated?",
    a: "Each of the 30 questions has a difficulty weight. Your weighted performance is mapped onto the standard IQ scale, which has a mean of 100 and a standard deviation of 15 (a 'deviation IQ'). That means about 68% of people score between 85 and 115. We explain the full method on our methodology page.",
  },
  {
    q: "How accurate is an online IQ test?",
    a: "An online screening test like this gives a reasonable estimate, but it is not a substitute for a clinically administered, individually-normed test (such as the WAIS) given by a psychologist. The result has a margin of error and is not a diagnosis.",
  },
  {
    q: "How is the IQ test different from the EQ, SQ, AQ, MQ, PQ and TQ tests?",
    a: "The IQ test has tasks with right answers and gives an estimate on the IQ scale. The other six are self-assessments: you say how often statements are true for you and get a percentage of the highest possible total on your own answers. They are not validated psychological tests and do not compare you with anyone.",
  },
  {
    q: "What kinds of questions are on the test?",
    a: "Five types: abstract/matrix reasoning (Raven's-style visual patterns), number series, verbal analogies, logical deduction, and spatial reasoning. The visual sections are 'culture-fair', meaning they don't depend on language or schooling, so the test works well across backgrounds.",
  },
  {
    q: "How long does the test take?",
    a: "About 20–30 minutes. There's a soft 30-minute timer because timed performance is part of what IQ tests measure, but you can move at your own pace and revisit questions before submitting.",
  },
  {
    q: "What is a good IQ score?",
    a: "Scores from 90 to 110 are considered average. 110–119 is high average, 120–129 is superior, and 130+ is the top ~2% used as the threshold by societies like Mensa. About half of all people score between 90 and 110.",
  },
  {
    q: "Can I retake the test?",
    a: "Absolutely, as many times as you like. Keep in mind that once you've seen the questions your score may rise a little on repeat attempts (a practice effect), so your first attempt is usually the most representative.",
  },
];
