// All text for the self-assessments in this language. Translate the strings only;
// the logic is in ./quotient-score.
import type { Quotient, QuotientKey } from "./quotient-score";

export const TEXT = {
  home: "Home",
  overviewPath: "/seven-intelligences",
  overviewName: "Seven intelligences",
  badge: "Self-assessment",
  statementCount: "12 statements",
  duration: "2–3 min",
  tryAlso: "Also try:",
  take: (code: string) => `Take the ${code} test`,
  noTimeLimit: "No time limit",
  private: "Your answers stay on your device",
  honesty:
    "This is a self-assessment for reflection, not a validated psychological test like an IQ test. There is no comparison group. You get a percentage of the highest possible total, worked out from your own answers.",
  start: "Start the self-assessment",
  question: "How often is this true for you?",
  progress: (n: number, total: number) => `Statement ${n} of ${total}`,
  scale: ["Never", "Rarely", "Sometimes", "Often", "Almost always"],
  back: "Back",
  next: "Next",
  finish: "See my result",
  keyboardHint: "Keyboard: 1 to 5 answers, Enter moves on. Arrow keys change the answer when one is focused, and otherwise move between statements.",
  percent: (n: number) => `${n}%`,
  resultTitle: (code: string) => `Your ${code} profile`,
  resultMeaning: "of the highest possible total on your own answers",
  facetsTitle: "Three parts",
  tipTitle: (facet: string) => `One tip for “${facet}”`,
  tipTitleEven: "One tip",
  share: "Share this self-assessment",
  shareText: (code: string) => `I tried a short ${code} self-assessment on Noēsis. Try it too:`,
  shareNote: "The link goes to the start page of the self-assessment. Your result is not included.",
  copied: "Link copied!",
  restart: "Take it again",
  nextAssessment: (code: string) => `Next: ${code}`,
  iqTest: "Take the IQ test",
  seeOverview: "See all seven",
  questionsTitle: "Questions and answers",
  profileTitle: "Your profile",
  profileIntro:
    "These are the self-assessments you have finished in this browser session. The percentages come from your own answers and do not compare you with anyone.",
  profileNotDone: "Not taken yet",
  profileAgain: "See the result",
  profileStart: "Start",
  profileIqTitle: "IQ is measured separately",
  profileIqText:
    "The IQ test uses tasks with right answers, so its result cannot go on the same scale as the self-assessments.",
};

export const QUOTIENTS: Record<QuotientKey, Quotient> = {
  eq: {
    code: "EQ",
    name: "Emotional intelligence",
    short: "Recognising your own feelings and thinking before you react.",
    looksAt: "How you notice, understand and handle your own feelings",
    metaTitle: "Free EQ test: emotional intelligence self-check",
    metaDescription:
      "A free EQ test with 12 statements about feelings and reactions. See your profile in three parts right away. A self-assessment, with no email needed.",
    h1: "EQ test: how do you handle your emotions?",
    intro:
      "A free emotional intelligence test based on how you see yourself. 12 statements about noticing feelings, holding back a reaction and moving on.",
    bands: [
      { label: "Lower part of the scale", text: "Your answers say feelings often arrive suddenly or are hard to pin down. That is a common place to start, and naming the feeling is a good first step." },
      { label: "Middle of the scale", text: "Your answers say it goes well in some situations and less well in others. Notice when it slips: who is there, and how tired are you?" },
      { label: "Upper part of the scale", text: "Your answers say you mostly notice what you feel and choose what to do with it. Ask someone who knows you whether they see the same." },
    ],
    facets: [
      {
        name: "Noticing",
        tip: "Stop twice a day and put one word on what you feel. Pick something more exact than “good” or “bad”.",
        statements: [
          { text: "I can name what I am feeling while it is happening." },
          { text: "I notice in my body when irritation starts to build." },
          { text: "I realise only afterwards that my mood decided what I said.", reversed: true },
          { text: "When my mood turns, I know what set it off." },
        ],
      },
      {
        name: "Pausing before acting",
        tip: "Give yourself a rule: write the angry reply if you like, but send it an hour later at the earliest.",
        statements: [
          { text: "When I get angry, I wait a moment before I answer." },
          { text: "I send messages in the heat of the moment that I regret.", reversed: true },
          { text: "I ask myself what I want to achieve before I raise something difficult." },
          { text: "I take a bad day out on the people around me.", reversed: true },
        ],
      },
      {
        name: "Handling feelings",
        tip: "Find one action that usually calms you, such as a walk, and decide in advance when you will use it.",
        statements: [
          { text: "When I feel uneasy, I do something that actually calms me." },
          { text: "I can get my work done while something is bothering me." },
          { text: "I go over the same thing for hours without getting anywhere.", reversed: true },
          { text: "When something weighs on me, I talk to someone about it." },
        ],
      },
    ],
    sections: [
      {
        title: "What is EQ?",
        paragraphs: [
          "EQ is short for emotional quotient and usually means emotional intelligence: how you perceive feelings, understand them and use that when you act. Researchers have studied it since around 1990, and Daniel Goleman's 1995 book made the term widely known. Experts still disagree about what it includes and whether tasks or questions about yourself measure it best.",
        ],
      },
      {
        title: "What this EQ test looks at",
        paragraphs: [
          "The statements are about everyday life. Do you notice a feeling while it is there? Do you get a moment to think before you reply? Do you have something to do when it gets rough? The three parts are connected but can differ a lot in one person. Some people know exactly what they feel and still send the angry message.",
        ],
      },
      {
        title: "How EQ differs from IQ",
        paragraphs: [
          "An IQ test gives you tasks with one right answer and compares the result with a distribution. There is no answer key here. You report how you behave, and the number only shows where on the scale your answers landed. You cannot add the two numbers together or say that one is higher than the other.",
        ],
      },
      {
        title: "How to read your result",
        paragraphs: [
          "If you answer “sometimes” to everything, you get 50%. A higher number means you more often recognise yourself in behaviour that tends to make feelings easier to live with. Look at the three parts more than the total. The gap between them often says the most about where to begin. If you retake it in a few weeks, you are only comparing with yourself.",
        ],
      },
      {
        title: "What it cannot tell you",
        paragraphs: [
          "It cannot say how others experience you, whether you do better than your neighbour or whether something is wrong. How your day has been affects the answers. It is not suited to hiring or to judging other people. If feelings have made daily life heavy for a while, talk to a doctor or a psychologist.",
        ],
      },
    ],
    faq: [
      { q: "Can I get an EQ score such as 120?", a: "Not here. A number like that needs a comparison group, and we do not have one. You get a percentage of the highest possible total on your own answers." },
      { q: "Can emotional intelligence be practised?", a: "Habits such as naming feelings and waiting before you reply can be practised. How much that changes you varies, and this test cannot measure it reliably." },
      { q: "How long does it take?", a: "Most people need two or three minutes. There is no time limit, and you can go back and change answers before you see the result." },
    ],
  },

  sq: {
    code: "SQ",
    name: "Social intelligence",
    short: "Reading people and a room, and helping a group work.",
    looksAt: "How you read others and act around them",
    metaTitle: "Social intelligence test (SQ): free self-check",
    metaDescription:
      "A free social intelligence test: 12 statements about reading the room, spotting discomfort and handling groups. A self-assessment with instant results.",
    h1: "Social intelligence test: can you read a room?",
    intro:
      "A short social intelligence (SQ) test based on what you do around other people. 12 statements about picking up signals, adjusting and including others.",
    bands: [
      { label: "Lower part of the scale", text: "Your answers say social situations are often hard to read or tiring to be in. Asking one more question than usual is a simple way to practise." },
      { label: "Middle of the scale", text: "Your answers say you pick up quite a bit but do not always act on it. Familiar and unfamiliar groups may feel very different." },
      { label: "Upper part of the scale", text: "Your answers say you often see what is going on and do something about it. Check your reading with the person now and then, since good guesses miss too." },
    ],
    facets: [
      {
        name: "Reading signals",
        tip: "In your next meeting, pick one moment to look around: who wants to speak, and who has checked out?",
        statements: [
          { text: "I notice when someone in a group becomes uncomfortable." },
          { text: "I can hear in the tone when “I'm fine” means something else." },
          { text: "I talk for a long time before I notice that people have lost interest.", reversed: true },
          { text: "When I walk into a room, I pick up the mood." },
        ],
      },
      {
        name: "Meeting the other person",
        tip: "Repeat what the other person said in your own words before you give your view.",
        statements: [
          { text: "I ask questions to understand what the other person means." },
          { text: "I interrupt people before they have finished.", reversed: true },
          { text: "I change how I explain things to suit the person I am talking to." },
          { text: "I plan my own reply while the other person is still talking.", reversed: true },
        ],
      },
      {
        name: "Being in a group",
        tip: "Look for the person who has said the least and ask them directly what they think.",
        statements: [
          { text: "I make room for people who have not had a chance to speak." },
          { text: "When two people in a group disagree, I help them hear each other." },
          { text: "I approach the person who is standing alone." },
          { text: "I withdraw when the atmosphere gets tense.", reversed: true },
        ],
      },
    ],
    sections: [
      {
        title: "What is social intelligence?",
        paragraphs: [
          "Social intelligence, often shortened to SQ, is about understanding people and acting wisely with them. The psychologist Edward Thorndike used the term as early as 1920, and researchers have worked on it since. It remains hard to separate from personality, experience and ordinary good manners. The abbreviation SQ is used mostly outside research.",
        ],
      },
      {
        title: "What this test looks at",
        paragraphs: [
          "First, whether you catch what is not said: closed body language, a short answer, a laugh that comes late. Then whether you give the other person space and adjust. Finally, what you do in a group, where someone often needs to bring in the quiet one or stay put when things get awkward.",
          "Being socially attentive is not the same as being outgoing. A quiet person can see a great deal, and a talkative one can miss most of it.",
        ],
      },
      {
        title: "The difference from IQ",
        paragraphs: [
          "The IQ test asks you to find patterns and draw conclusions on your own, with an answer key. Social situations rarely have one, and this page does not test you live. It only collects your own view of what you usually do.",
        ],
      },
      {
        title: "How to use the result",
        paragraphs: [
          "The percentage shows how much of the highest possible total your answers gave. Take the lowest part and try the tip somewhere ordinary, such as at lunch. To learn how you actually come across, you have to ask someone who sees you in several settings.",
        ],
      },
      {
        title: "Limits",
        paragraphs: [
          "We cannot see you with other people. Culture, language, hearing and how safe you feel in a group all affect what these statements mean to you. A low number is not a sign of any diagnosis, and a high one does not guarantee that people enjoy working with you.",
        ],
      },
    ],
    faq: [
      { q: "Am I socially intelligent if I enjoy big parties?", a: "Not necessarily. The statements ask whether you notice others and take them into account, not whether you like being social." },
      { q: "How are SQ and EQ different?", a: "Roughly, the EQ test here is about your own feelings, while SQ is about other people and what happens between you. In research the ideas overlap." },
      { q: "Can I answer for someone else?", a: "We advise against it. The statements are written for your own experience, and guesses about another person easily turn into a label." },
    ],
  },

  aq: {
    code: "AQ",
    name: "Adversity quotient",
    short: "Dealing with setbacks and uncertainty, recovering and trying another way.",
    looksAt: "How you meet failure, uncertainty and sudden change",
    metaTitle: "Adversity quotient test (AQ): free self-check",
    metaDescription:
      "A free adversity quotient test: 12 statements about setbacks, uncertainty and changing strategy. See your profile in three parts right away.",
    h1: "Adversity quotient test: how do you bounce back?",
    intro:
      "AQ here means adversity quotient. This free test has 12 statements about what you do when a plan falls apart, an answer is slow to come or something goes wrong.",
    bands: [
      { label: "Lower part of the scale", text: "Your answers say setbacks often knock you off course for a while. It may also mean you have had a lot to deal with. Start with the smallest step you can take." },
      { label: "Middle of the scale", text: "Your answers say you do move on, but some kinds of adversity stay with you longer. See whether failure, waiting or changing course costs you most." },
      { label: "Upper part of the scale", text: "Your answers say you usually recover and find another way. Make sure that does not turn into never asking for help." },
    ],
    facets: [
      {
        name: "Recovering",
        tip: "After a setback, write down one thing that was yours to influence and one that was not.",
        statements: [
          { text: "After a setback, I get going again within a reasonable time." },
          { text: "A single mistake ruins my whole day.", reversed: true },
          { text: "I separate what went wrong from what I am worth." },
          { text: "When I am turned down, I try again." },
        ],
      },
      {
        name: "Living with uncertainty",
        tip: "Split a worry into two lists: what you can act on today and what has to wait. Do one thing from the first.",
        statements: [
          { text: "I can take the next step before I have all the answers." },
          { text: "While I wait for an answer, I get little else done.", reversed: true },
          { text: "When something unexpected happens, I first work out what I actually know." },
          { text: "I picture the worst outcome and get stuck in it.", reversed: true },
        ],
      },
      {
        name: "Changing strategy",
        tip: "Before you try a third time, write down what you will do differently.",
        statements: [
          { text: "When a plan falls apart, I make a new one." },
          { text: "I repeat the same approach although it is failing.", reversed: true },
          { text: "I ask for advice when I have been stuck for a while." },
          { text: "After something goes wrong, I work out what I want to change." },
        ],
      },
    ],
    sections: [
      {
        title: "What does AQ mean?",
        paragraphs: [
          "Adversity quotient is a popular term from management and self-help writing of the late 1990s. It describes how people meet obstacles. The abbreviation is not an established psychological measure. Related subjects such as coping and resilience are widely researched.",
          "Note that AQ is also the short name of a questionnaire about autistic traits. This test has nothing to do with autism.",
        ],
      },
      {
        title: "Three sides of handling adversity",
        paragraphs: [
          "Recovering is about the time after the blow. Living with uncertainty is about the days before you know how things will turn out. Changing strategy is about what you do differently. Some people get up fast and run into the same wall. Others think carefully but find waiting very hard. That is why each part is shown on its own.",
        ],
      },
      {
        title: "AQ and IQ",
        paragraphs: [
          "An IQ test shows how you solve well-defined problems there and then. It says little about what you do the week after a rejection. This self-assessment asks about exactly that, but it rests only on what you remember and choose to report.",
        ],
      },
      {
        title: "How to read the number",
        paragraphs: [
          "100% means you chose the sturdiest answer to all twelve statements, not that trouble bounces off you. 50% matches “sometimes” on everything. Think of a particular period while you answer, such as the past six months. Your answers will then lean less on how you would like to be.",
        ],
      },
      {
        title: "What it misses",
        paragraphs: [
          "How hard the adversity is, how much support you have and what is at stake matter a great deal. The test knows none of that, so a low number is no verdict on your willpower. If something is becoming too heavy, talk to someone you trust or to a doctor.",
        ],
      },
    ],
    faq: [
      { q: "Is AQ the same as resilience?", a: "They are close. Resilience is a research term and AQ is a popular label. This test measures neither in a professional sense, but it helps you think about your habits." },
      { q: "Is this the AQ test for autism?", a: "No. The autism questionnaire is also called AQ but covers something quite different. If you wonder about autism, raise it with a doctor." },
      { q: "Is my result saved anywhere?", a: "Your answers stay in the browser session on your device, so a reload keeps them. They are not sent to us, and they disappear when you close the tab." },
    ],
  },

  mq: {
    code: "MQ",
    name: "Moral intelligence",
    short: "Judging what you should do, not only what you can do.",
    looksAt: "How you weigh fairness, responsibility and boundaries",
    metaTitle: "Moral intelligence test (MQ): free self-check",
    metaDescription:
      "A free moral intelligence test: 12 statements about fairness, owning mistakes and boundaries in daily life. A self-assessment for reflection.",
    h1: "Moral intelligence test: do you act on your values?",
    intro:
      "MQ stands for moral intelligence. 12 statements about everyday choices where what you can do is not always what you should do.",
    caution:
      "People tend to rate their own morals kindly. Try to think of particular events, not of the person you would like to be.",
    bands: [
      { label: "Lower part of the scale", text: "Your answers say choices are often made by habit or by what is easiest at the time. Answering that openly is a good basis for looking closer at one situation." },
      { label: "Middle of the scale", text: "Your answers say you often act on what you believe, but less so when it costs something. Think about which situations make it hardest." },
      { label: "Upper part of the scale", text: "Your answers say you usually consider others, own your mistakes and keep your limits. Self-ratings on morals easily run kind, so ask someone who dares to disagree." },
    ],
    facets: [
      {
        name: "Fairness",
        tip: "Before you decide something that affects others, ask: would I accept this if I were in their place?",
        statements: [
          { text: "I think about who will be affected before I make a choice." },
          { text: "I give other people credit for what they contributed." },
          { text: "I judge friends more gently than others who do the same thing.", reversed: true },
          { text: "I hear both sides before I decide who is right." },
        ],
      },
      {
        name: "Responsibility",
        tip: "The next time you make a mistake, say it early, in one sentence without an explanation.",
        statements: [
          { text: "I own up to my mistakes before anyone else finds them." },
          { text: "I bend the truth to avoid an awkward moment.", reversed: true },
          { text: "I keep my promises after they have become inconvenient." },
          { text: "When something goes wrong, I point to other people's part before mine.", reversed: true },
        ],
      },
      {
        name: "Boundaries",
        tip: "Decide in advance what you will not take part in, and practise one short sentence you can use.",
        statements: [
          { text: "I say no to something I think is wrong while others go along." },
          { text: "I speak up when someone is treated badly." },
          { text: "I do things against my better judgement to be liked.", reversed: true },
          { text: "I ask before I use something that belongs to someone else." },
        ],
      },
    ],
    sections: [
      {
        title: "What is meant by MQ?",
        paragraphs: [
          "MQ is a popular abbreviation for moral intelligence: seeing that a choice has a moral side, weighing it and acting on the answer. Researchers study moral reasoning and behaviour, but MQ is not a recognised unit of measurement. Nor is there agreement on one right moral position in hard cases.",
          "So we do not ask what you think about big political disputes. We ask about habits that most people would accept as reasonable.",
        ],
      },
      {
        title: "Fairness, responsibility and boundaries",
        paragraphs: [
          "The first part is about counting other people in and treating like cases alike. The second is about what you do when you are the one who got it wrong. The third is about saying stop, whether to your own actions or to something you see.",
        ],
      },
      {
        title: "Why this is not an IQ test",
        paragraphs: [
          "You can reason sharply and still choose whatever benefits you. An IQ test gives points for correct solutions to logical tasks. Here there is no answer key and no ranking of people, only your own account of what you tend to do.",
        ],
      },
      {
        title: "Read the result with some doubt",
        paragraphs: [
          "Most of us like to see ourselves as fair and honest, and that pushes the number up. One useful trick is to take a statement you answered “almost always” and look for the last time it was not true. The part with the lowest percentage suggests where to look first.",
        ],
      },
      {
        title: "What it cannot decide",
        paragraphs: [
          "It cannot say whether you are a good person. It should not be used to assess applicants, employees or a partner. The situation, the pressure and the price of doing the right thing change behaviour in ways twelve statements do not capture.",
        ],
      },
    ],
    faq: [
      { q: "Can morality be measured?", a: "Not the way you measure length or weight. Researchers examine parts of moral judgement and behaviour, but a short online test can only help you reflect." },
      { q: "What if I answer what I know is “right”?", a: "Then you get a high number that tells you nothing. Nobody else sees your answers, so you gain most by answering how it actually went last time." },
      { q: "Why are some statements the other way round?", a: "Four of the twelve describe things you would rather do seldom. They count in the opposite direction, so picking the same answer throughout does not pay off." },
    ],
  },

  pq: {
    code: "PQ",
    name: "Physical awareness",
    short: "Noticing your body's signals, handling stress and recovering.",
    looksAt: "How you notice tiredness, meet stress and get rest",
    metaTitle: "PQ test: do you notice your body's signals?",
    metaDescription:
      "A free PQ test: 12 statements about body signals, stress and rest in daily life. A self-assessment for reflection, not health advice. Instant result.",
    h1: "PQ test: do you listen to your body?",
    intro:
      "PQ here means physical self-awareness, not strength or fitness. 12 statements about noticing tiredness, handling stress and getting the recovery you need.",
    caution:
      "This is not health advice or a medical assessment. If symptoms last or you are worried, see a doctor.",
    bands: [
      { label: "Lower part of the scale", text: "Your answers say signals are often missed or breaks fall away. Choose one small habit, such as a set time to put screens aside." },
      { label: "Middle of the scale", text: "Your answers say you have some good habits that slip in busy periods. Think about what disappears first when things heat up." },
      { label: "Upper part of the scale", text: "Your answers say you usually notice what you need and make room for it. It may be worth writing down what works, for busier times." },
    ],
    facets: [
      {
        name: "Noticing signals",
        tip: "Take half a minute at midday to check your shoulders, jaw, breathing and hunger.",
        statements: [
          { text: "I notice that I am tired before I am completely drained." },
          { text: "I realise I am hungry or thirsty only once I have a headache.", reversed: true },
          { text: "I notice when I am tensing my shoulders or jaw." },
          { text: "I know how stress usually feels in my body." },
        ],
      },
      {
        name: "Meeting stress",
        tip: "When a day is full, drop or move one thing before you start, not after you are worn out.",
        statements: [
          { text: "When pressure rises, I take short breaks." },
          { text: "I push on long after my body has told me to stop.", reversed: true },
          { text: "I clear things from my plans when it gets to be too much." },
          { text: "I move around during the day to work off tension." },
        ],
      },
      {
        name: "Recovering",
        tip: "Set an alarm for when the evening should start to wind down, not only for when to get up.",
        statements: [
          { text: "I set aside enough time to sleep." },
          { text: "I stay on a screen although I should be asleep.", reversed: true },
          { text: "After a demanding period, I plan some quieter days." },
          { text: "I fill my days off completely with duties.", reversed: true },
        ],
      },
    ],
    sections: [
      {
        title: "What is PQ?",
        paragraphs: [
          "PQ usually stands for physical quotient. It is a popular expression with no fixed definition, and some use it for physical fitness. We mean something narrower: whether you notice how your body is doing and whether you act on it.",
          "Sleep, stress and recovery are heavily researched, but that does not make PQ an established measure.",
        ],
      },
      {
        title: "What the self-assessment asks",
        paragraphs: [
          "Signals often come before you think about them: heavy concentration, a stiff neck, a short temper. The stress part asks what you do while it is going on. The recovery part asks about sleep, screens and days off. No statement is about weight, looks or how fast you run.",
        ],
      },
      {
        title: "How it differs from IQ",
        paragraphs: [
          "The IQ test sets tasks with right answers. This one has none and simply reflects how you see your habits. Being worn out on the day of an IQ test may affect how you do, but the numbers here cannot be used to correct an IQ result.",
        ],
      },
      {
        title: "How to use the number",
        paragraphs: [
          "Look at the lowest of the three parts and pick one change small enough to survive a busy week. Shift work, young children, caring duties and illness limit what you can choose. A low number may say as much about your circumstances as about you.",
        ],
      },
      {
        title: "When a test is not enough",
        paragraphs: [
          "It cannot assess your health, find the cause of tiredness or say whether your sleep is good enough. Ongoing exhaustion, pain, sleep problems or other complaints belong with a doctor. In a medical emergency, call your local emergency number.",
        ],
      },
    ],
    faq: [
      { q: "Does this measure fitness or strength?", a: "No. You can be very fit and still miss that you are worn out. The statements are about attention and habits." },
      { q: "I always have low energy. What does my result mean?", a: "It cannot explain why. Low energy that lasts should be checked by a doctor, whatever you get here." },
      { q: "How often can I take it?", a: "As often as you like. A couple of weeks between attempts makes it easier to see whether a new habit has stuck." },
    ],
  },

  tq: {
    code: "TQ",
    name: "Technical intelligence",
    short: "Learning new technology, finding faults and adapting to new systems.",
    looksAt: "How you learn unfamiliar systems and troubleshoot",
    metaTitle: "TQ test: how do you handle new technology?",
    metaDescription:
      "A free TQ test: 12 statements about learning new technology, troubleshooting and adapting to new systems. A self-assessment with instant results.",
    h1: "TQ test: how do you meet new technology?",
    intro:
      "TQ stands for technical intelligence. 12 statements about what you do when an app is new, the printer refuses or work switches to another system.",
    bands: [
      { label: "Lower part of the scale", text: "Your answers say new technology often puts up resistance. That is usually more about confidence and practice than talent. Experiment where nothing can be lost." },
      { label: "Middle of the scale", text: "Your answers say you manage a fair amount but something holds you back. See whether starting, troubleshooting or adapting is the heaviest." },
      { label: "Upper part of the scale", text: "Your answers say you usually work out unfamiliar things on your own. Explaining them patiently to others is a good next exercise." },
    ],
    facets: [
      {
        name: "Learning something new",
        tip: "Give yourself ten minutes with a new tool and one concrete task before you look at a guide.",
        statements: [
          { text: "I experiment when I meet an unfamiliar program." },
          { text: "I put off using new tools for as long as I can.", reversed: true },
          { text: "I look up a guide when I need to understand something technical." },
          { text: "I recognise things from other systems and use that knowledge again." },
        ],
      },
      {
        name: "Troubleshooting",
        tip: "Write down what you expected and what happened. Then change only one thing at a time.",
        statements: [
          { text: "When something stops working, I test one possible cause at a time." },
          { text: "I read the error message before I do anything else." },
          { text: "I click everything and hope the fault goes away.", reversed: true },
          { text: "I hand the problem straight to someone else.", reversed: true },
        ],
      },
      {
        name: "Adapting",
        tip: "When a system changes, pick the three things you do most often and learn those first.",
        statements: [
          { text: "After a big update, I soon find the new way of doing things." },
          { text: "I stick to the old method although the new one saves time.", reversed: true },
          { text: "I make my own notes on things I will need to do again." },
          { text: "I can show someone else how I solved a technical problem." },
        ],
      },
    ],
    sections: [
      {
        title: "What is TQ?",
        paragraphs: [
          "TQ is an informal term for how well someone learns and uses technology. It is not an established idea in psychology, and people put different things into it. Digital skills, which schools and employers often talk about, cover some of the same ground.",
        ],
      },
      {
        title: "Learning, troubleshooting, adapting",
        paragraphs: [
          "You do not need to write code to answer. The statements apply to phones, household machines and work systems as much as to computers. We ask about your approach: do you dare to try, do you look for the fault in an orderly way, and do you settle in when something changes?",
          "Knowing one particular program well is a different thing. Someone can know a lot about it and still dislike everything new.",
        ],
      },
      {
        title: "TQ compared with IQ",
        paragraphs: [
          "Troubleshooting uses logic, and so do IQ tasks. The difference is in how we ask. The IQ test has you solve problems and counts the correct ones. The TQ test has you describe habits. It does not check whether you can actually get the printer working.",
        ],
      },
      {
        title: "How to read the profile",
        paragraphs: [
          "The total is your share of the highest possible total. The parts show where you feel the most resistance. If troubleshooting is lowest, a fixed order of steps may help. If it is adapting, you may need time to practise more than you need ability.",
        ],
      },
      {
        title: "Caveats",
        paragraphs: [
          "Badly designed software can make anyone feel helpless. Age, experience and access to training also play a part. The result should not be used to decide who is suited to a job.",
        ],
      },
    ],
    faq: [
      { q: "Do I need to be good with computers to score high?", a: "No. The statements are about how you go about things, not what you already know about particular tools." },
      { q: "Can I get better at troubleshooting?", a: "It can be practised. Start by changing one thing at a time and noting what happens, so you do not have to guess again next time." },
      { q: "Is TQ the same as technical talent?", a: "No. Talent and skills have to be tried out with tasks. This is only your own view of your habits." },
    ],
  },
};
