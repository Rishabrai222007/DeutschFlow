export interface Lesson {
  id: string;
  level: 'A0' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  title: string;
  description: string;
  sections: LessonSection[];
  quiz: QuizQuestion[];
}

export interface LessonSection {
  title: string;
  content: string; // Markdown
  vocabulary?: { german: string; english: string; pronunciation: string }[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export const lessons: Lesson[] = [
  {
    id: 'a0-1',
    level: 'A0',
    title: 'The German Alphabet & Phonetics',
    description: 'The foundation of German pronunciation and special characters.',
    sections: [
      {
        title: 'Alphabet Matrix',
        content: `German shares structural glyphs with English but introduces unique vocalizations. Correct phonetics from day one is critical.

| Letter | Phonetic Sound | German Exemplar | Meaning |
|---|---|---|---|
| A / a | "ah" as in father | **Apfel** | Apple |
| B / b | "b" in bed; "p" at end | **Ball** | Ball |
| C / c | "ts" before e/i; "k" else | **Café** | Café |
| D / d | "d" in dog; "t" at end | **Ding** | Thing |
| E / e | "eh" as in bet | **Elefant** | Elephant |
| G / g | "g" in gold; "k" at end | **Garten** | Garden |
| J / j | "y" as in yes | **Jahr** | Year |
| W / w | "v" sound as in video | **Wasser** | Water |
| Z / z | Sharp "ts" as in cats | **Zug** | Train |`,
        vocabulary: [
          { german: 'Apfel', english: 'Apple', pronunciation: 'UP-fuhl' },
          { german: 'Wasser', english: 'Water', pronunciation: 'VAH-ser' },
          { german: 'Zug', english: 'Train', pronunciation: 'TSOOG' }
        ]
      },
      {
        title: 'Diacritics & Special Characters',
        content: `The missing links for English speakers are the mutated vowels (**Umlauts**) and the sharp S (**ß**).

- **Ä / ä**: Sounds like "e" in "bed". *Mädchen* (MAID-khen).
- **Ö / ö**: Shape lips for "oh", say English "ay". *Öl* (uhrl).
- **Ü / ü**: Whistle position, say English "ee". *Über* (EW-ber).
- **ß (Eszett)**: Represents double "s". Never starts a word. *Straße* (SHTRAHS-seh).`
      }
    ],
    quiz: [
      {
        question: 'Which character represents a double "s" sound?',
        options: ['Ä', 'Ö', 'ß', 'Ü'],
        correctAnswer: 'ß',
        explanation: 'The Eszett (ß) is a special German character that sounds like "ss".'
      }
    ]
  },
  {
    id: 'a0-2',
    level: 'A0',
    title: 'Gender System & Word Order',
    description: 'Understanding Der, Die, Das and the V2 rule.',
    sections: [
      {
        title: 'Grammatical Genders',
        content: `German nouns belong to specific classes known as grammatical genders.
- **Der** (Masculine) — *Der Mann* (The man)
- **Die** (Feminine) — *Die Frau* (The woman)
- **Das** (Neuter) — *Das Kind* (The child)

**Crucial rule:** Biological gender $\neq$ Grammatical gender. For example, *das Mädchen* (the girl) is neuter. Always learn the article with the noun!`
      },
      {
        title: 'Fundamental Word Order (V2 Rule)',
        content: `The golden rule of German syntax is the **V2 Rule**. In a standard sentence, the conjugated verb MUST occupy the second position.

**Example:**
*Ich* (1) **lerne** (2) *heute Deutsch* (3).
(I am learning German today.)

If you move "Heute" to position 1:
*Heute* (1) **lerne** (2) *ich Deutsch* (3).`
      }
    ],
    quiz: [
      {
        question: 'In a standard German sentence, which position must the conjugated verb occupy?',
        options: ['1st', '2nd', '3rd', 'Last'],
        correctAnswer: '2nd',
        explanation: 'This is known as the V2 (Verb Second) rule.'
      }
    ]
  },
  {
    id: 'a1-1',
    level: 'A1',
    title: 'Survival Vocabulary',
    description: 'Essential high-frequency terms for daily life.',
    sections: [
      {
        title: 'A1 Core Lexicon',
        content: `Start building your base with these high-frequency nouns and verbs.`,
        vocabulary: [
          { german: 'Der Vater', english: 'Father', pronunciation: 'dare FAH-ter' },
          { german: 'Die Mutter', english: 'Mother', pronunciation: 'dee MOOT-ter' },
          { german: 'Das Haus', english: 'House', pronunciation: 'dahs HOWSS' },
          { german: 'Lernen', english: 'To learn', pronunciation: 'LEHR-nen' },
          { german: 'Sprechen', english: 'To speak', pronunciation: 'SHPREH-khen' },
          { german: 'Essen', english: 'To eat', pronunciation: 'ESS-en' }
        ]
      }
    ],
    quiz: [
      {
        question: 'What is the German word for "to speak"?',
        options: ['Lernen', 'Sprechen', 'Essen', 'Trinken'],
        correctAnswer: 'Sprechen',
        explanation: 'Sprechen is the verb for speaking.'
      }
    ]
  },
  {
    id: 'a1-2',
    level: 'A1',
    title: 'The Case System (Part 1)',
    description: 'Introduction to Nominative and Accusative cases.',
    sections: [
      {
        title: 'The Four Cases',
        content: `German alters articles based on the noun's role in the sentence.
1. **Nominative**: The Subject (who is doing the action).
2. **Accusative**: The Direct Object (who is being acted upon).

| Case | Masculine | Feminine | Neuter | Plural |
|---|---|---|---|---|
| Nominative | der | die | das | die |
| Accusative | **den** | die | das | die |

*Notice: Only the masculine article changes in Accusative!*`
      }
    ],
    quiz: [
      {
        question: 'Which article changes from Nominative to Accusative?',
        options: ['der', 'die', 'das', 'None'],
        correctAnswer: 'der',
        explanation: 'Only the masculine "der" changes to "den" in the accusative case.'
      }
    ]
  },
  {
    id: 'a1-3',
    level: 'A1',
    title: 'Verb Conjugation',
    description: 'How to use regular verbs in the present tense.',
    sections: [
      {
        title: 'Present Tense (Präsens)',
        content: `Regular verbs follow a clear pattern by adding suffixes to the stem.
**Example: Machen (to do/make)** - Stem: *mach-*

- Ich **mache** (-e)
- Du **machst** (-st)
- Er/Sie/Es **macht** (-t)
- Wir **machen** (-en)
- Ihr **macht** (-t)
- Sie/sie **machen** (-en)`
      }
    ],
    quiz: [
      {
        question: 'What is the ending for the "du" form of a regular verb?',
        options: ['-e', '-st', '-t', '-en'],
        correctAnswer: '-st',
        explanation: 'The second-person singular ending is always -st.'
      }
    ]
  },
  {
    id: 'a1-4',
    level: 'A1',
    title: 'Professional Self-Introduction',
    description: 'Learn how to introduce yourself in a corporate setting.',
    sections: [
      {
        title: 'Meeting a Colleague',
        content: `Study this dialogue carefully. Note the formal "Sie" usage.

**Herr Schmidt:** Guten Tag, mein Name ist Karl Schmidt. Es freut mich außerordentlich, Sie kennenzulernen.
(Good day, my name is Karl Schmidt. It pleases me extraordinarily to meet you.)

**Frau Wagner:** Guten Tag, Herr Schmidt. Mein Name ist Sabine Wagner. Ich leite die IT-Abteilung bei Siemens.
(Good day, Mr. Schmidt. My name is Sabine Wagner. I manage the IT department at Siemens.)`
      }
    ],
    quiz: [
      {
        question: 'What does "Es freut mich" mean?',
        options: ['I am happy', 'It pleases me', 'I am sad', 'Good morning'],
        correctAnswer: 'It pleases me',
        explanation: '"Es freut mich" is the standard way to say "Pleased to meet you".'
      }
    ]
  },
  {
    id: 'a2-1',
    level: 'A2',
    title: 'Work & Daily Routine',
    description: 'Intermediate vocabulary for the workplace.',
    sections: [
      {
        title: 'A2 Lexical Threshold',
        content: `Intermediate basic items focusing on routine employment and expressive verbs.`,
        vocabulary: [
          { german: 'Der Beruf', english: 'Profession', pronunciation: 'dare beh-ROOF' },
          { german: 'Einkaufen', english: 'To shop', pronunciation: 'EYE-n-kow-fen' },
          { german: 'Arbeiten', english: 'To work', pronunciation: 'ARR-by-ten' },
          { german: 'Bezahlen', english: 'To pay', pronunciation: 'beh-TSAH-len' }
        ]
      }
    ],
    quiz: [
      {
        question: 'What is "Der Beruf"?',
        options: ['The Beer', 'The Profession', 'The House', 'The City'],
        correctAnswer: 'The Profession',
        explanation: 'Beruf refers to one\'s occupation or trade.'
      }
    ]
  },
  {
    id: 'b1-1',
    level: 'B1',
    title: 'Professional Expression',
    description: 'Detailed explanations and professional events.',
    sections: [
      {
        title: 'B1 Lexical Threshold',
        content: `Independent usage tokens allowing detailed explanations of goals and professional events.`,
        vocabulary: [
          { german: 'Die Entscheidung', english: 'Decision', pronunciation: 'dee ent-SHY-dung' },
          { german: 'Empfehlen', english: 'To recommend', pronunciation: 'emp-FAY-len' },
          { german: 'Verstehen', english: 'To understand', pronunciation: 'fehr-SHTAY-hen' },
          { german: 'Die Umwelt', english: 'Environment', pronunciation: 'dee OOM-velt' }
        ]
      }
    ],
    quiz: [
      {
        question: 'What does "Empfehlen" mean?',
        options: ['To eat', 'To recommend', 'To decide', 'To environment'],
        correctAnswer: 'To recommend',
        explanation: 'Empfehlen is the verb for making a recommendation.'
      }
    ]
  },
  {
    id: 'b2-1',
    level: 'B2',
    title: 'Native Idioms & Nuances',
    description: 'Sound like a cultured native speaker.',
    sections: [
      {
        title: 'Critical German Idioms',
        content: `To sound less like an algorithm and more like a human, internalize these:

- **Ich verstehe nur Bahnhof**: "I understand only train station" → I have no idea what you are saying.
- **Die Kirche im Dorf lassen**: "To leave the church in the village" → To not overreact.
- **Da steppt der Bär**: "There steps the bear" → The place is incredibly lively!`,
        vocabulary: [
          { german: 'Bahnhof', english: 'Train station', pronunciation: 'BAHN-hof' },
          { german: 'Kirche', english: 'Church', pronunciation: 'KEER-khuh' }
        ]
      }
    ],
    quiz: [
      {
        question: 'What does "Ich verstehe nur Bahnhof" actually mean?',
        options: ['I am at the station', 'I am lost', 'I don\'t understand anything', 'I like trains'],
        correctAnswer: 'I don\'t understand anything',
        explanation: 'This common idiom expresses complete confusion.'
      }
    ]
  }
];
