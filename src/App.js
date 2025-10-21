import React, { useState, useEffect } from 'react';

// Translations for UI
const translations = {
  en: {
    title: 'LinguaLearn',
    subtitle: 'Master Languages Naturally',
    selectLearning: 'Choose Your Language',
    lessons: 'Lessons',
    progress: 'Progress',
    completed: 'Completed',
    markComplete: 'Mark Complete',
    backToHome: 'Back to Home',
    startLesson: 'Start Lesson',
    vocabulary: 'Vocabulary',
    phrases: 'Key Phrases',
    lesson: 'Lesson',
    of: 'of',
    takeQuiz: 'Take Quiz',
    question: 'Question',
    submitAnswer: 'Submit Answer',
    nextQuestion: 'Next Question',
    finishQuiz: 'Finish Quiz',
    yourScore: 'Your Score',
    correct: 'Correct!',
    wrong: 'Wrong!',
    tryAgain: 'Try Again',
    backToLesson: 'Back to Lesson'
  },
  es: {
    title: 'LinguaLearn',
    subtitle: 'Domina Idiomas Naturalmente',
    selectLearning: 'Elige Tu Idioma',
    lessons: 'Lecciones',
    progress: 'Progreso',
    completed: 'Completado',
    markComplete: 'Marcar Completo',
    backToHome: 'Volver a Inicio',
    startLesson: 'Comenzar Lección',
    vocabulary: 'Vocabulario',
    phrases: 'Frases Clave',
    lesson: 'Lección',
    of: 'de',
    takeQuiz: 'Hacer Examen',
    question: 'Pregunta',
    submitAnswer: 'Enviar Respuesta',
    nextQuestion: 'Siguiente Pregunta',
    finishQuiz: 'Terminar Examen',
    yourScore: 'Tu Puntuación',
    correct: '¡Correcto!',
    wrong: '¡Incorrecto!',
    tryAgain: 'Intentar de Nuevo',
    backToLesson: 'Volver a Lección'
  },
  fr: {
    title: 'LinguaLearn',
    subtitle: 'Maîtrisez les Langues Naturellement',
    selectLearning: 'Choisissez Votre Langue',
    lessons: 'Leçons',
    progress: 'Progrès',
    completed: 'Terminé',
    markComplete: 'Marquer Terminé',
    backToHome: 'Retour Accueil',
    startLesson: 'Commencer',
    vocabulary: 'Vocabulaire',
    phrases: 'Phrases Clés',
    lesson: 'Leçon',
    of: 'de',
    takeQuiz: 'Faire le Quiz',
    question: 'Question',
    submitAnswer: 'Soumettre la Réponse',
    nextQuestion: 'Question Suivante',
    finishQuiz: 'Terminer le Quiz',
    yourScore: 'Votre Score',
    correct: 'Correct !',
    wrong: 'Faux !',
    tryAgain: 'Réessayer',
    backToLesson: 'Retour à la Leçon'
  },
  de: {
    title: 'LinguaLearn',
    subtitle: 'Beherrsche Sprachen Natürlich',
    selectLearning: 'Wähle Deine Sprache',
    lessons: 'Lektionen',
    progress: 'Fortschritt',
    completed: 'Abgeschlossen',
    markComplete: 'Als Abgeschlossen Markieren',
    backToHome: 'Zurück zur Startseite',
    startLesson: 'Lektion Starten',
    vocabulary: 'Wortschatz',
    phrases: 'Schlüsselsätze',
    lesson: 'Lektion',
    of: 'von',
    takeQuiz: 'Quiz Machen',
    question: 'Frage',
    submitAnswer: 'Antwort Einreichen',
    nextQuestion: 'Nächste Frage',
    finishQuiz: 'Quiz Beenden',
    yourScore: 'Dein Ergebnis',
    correct: 'Richtig!',
    wrong: 'Falsch!',
    tryAgain: 'Nochmal Versuchen',
    backToLesson: 'Zurück zur Lektion'
  },
  it: {
    title: 'LinguaLearn',
    subtitle: 'Padroneggia le Lingue Naturalmente',
    selectLearning: 'Scegli la Tua Lingua',
    lessons: 'Lezioni',
    progress: 'Progresso',
    completed: 'Completato',
    markComplete: 'Segna come Completato',
    backToHome: 'Torna alla Home',
    startLesson: 'Inizia Lezione',
    vocabulary: 'Vocabolario',
    phrases: 'Frasi Chiave',
    lesson: 'Lezione',
    of: 'di',
    takeQuiz: 'Fai il Quiz',
    question: 'Domanda',
    submitAnswer: 'Invia Risposta',
    nextQuestion: 'Prossima Domanda',
    finishQuiz: 'Termina Quiz',
    yourScore: 'Il Tuo Punteggio',
    correct: 'Corretto!',
    wrong: 'Sbagliato!',
    tryAgain: 'Riprova',
    backToLesson: 'Torna alla Lezione'
  },
  zh: {
    title: '语言学习',
    subtitle: '自然掌握语言',
    selectLearning: '选择您的语言',
    lessons: '课程',
    progress: '进度',
    completed: '已完成',
    markComplete: '标记完成',
    backToHome: '返回首页',
    startLesson: '开始课程',
    vocabulary: '词汇',
    phrases: '关键短语',
    lesson: '课程',
    of: '的',
    takeQuiz: '参加测验',
    question: '问题',
    submitAnswer: '提交答案',
    nextQuestion: '下一题',
    finishQuiz: '完成测验',
    yourScore: '您的分数',
    correct: '正确！',
    wrong: '错误！',
    tryAgain: '再试一次',
    backToLesson: '返回课程'
  },
  ja: {
    title: 'リンガラーン',
    subtitle: '自然に言語を習得',
    selectLearning: '言語を選択',
    lessons: 'レッスン',
    progress: '進捗',
    completed: '完了',
    markComplete: '完了としてマーク',
    backToHome: 'ホームに戻る',
    startLesson: 'レッスンを開始',
    vocabulary: '語彙',
    phrases: 'キーフレーズ',
    lesson: 'レッスン',
    of: 'の',
    takeQuiz: 'クイズを受ける',
    question: '問題',
    submitAnswer: '回答を送信',
    nextQuestion: '次の問題',
    finishQuiz: 'クイズを終了',
    yourScore: 'あなたのスコア',
    correct: '正解！',
    wrong: '不正解！',
    tryAgain: '再挑戦',
    backToLesson: 'レッスンに戻る'
  },
  hi: {
    title: 'लिंगुआलर्न',
    subtitle: 'प्राकृतिक रूप से भाषाएँ सीखें',
    selectLearning: 'अपनी भाषा चुनें',
    lessons: 'पाठ',
    progress: 'प्रगति',
    completed: 'पूर्ण',
    markComplete: 'पूर्ण चिह्नित करें',
    backToHome: 'होम पर वापस',
    startLesson: 'पाठ शुरू करें',
    vocabulary: 'शब्दावली',
    phrases: 'मुख्य वाक्यांश',
    lesson: 'पाठ',
    of: 'का',
    takeQuiz: 'क्विज लें',
    question: 'प्रश्न',
    submitAnswer: 'उत्तर जमा करें',
    nextQuestion: 'अगला प्रश्न',
    finishQuiz: 'क्विज समाप्त करें',
    yourScore: 'आपका स्कोर',
    correct: 'सही!',
    wrong: 'गलत!',
    tryAgain: 'फिर से कोशिश करें',
    backToLesson: 'पाठ पर वापस'
  }
};

// Learning content
const content = {
  spanish: {
    name: 'Spanish',
    flag: '🇪🇸',
    color: '#e74c3c',
    lessons: [
      {
        id: 1,
        title: 'Greetings',
        desc: 'Essential Spanish greetings',
        video: 'https://www.youtube.com/embed/DA6qYffJE80',
        vocab: ['Hola - Hello', 'Adiós - Goodbye', 'Gracias - Thanks', 'Por favor - Please'],
        phrases: ['¿Cómo estás? - How are you?', 'Mucho gusto - Nice to meet you', 'Buenos días - Good morning'],
        quiz: [
          { q: 'How do you say "Hello" in Spanish?', opts: ['Hola', 'Adiós', 'Gracias', 'Buenos'], ans: 0 },
          { q: 'What does "Gracias" mean?', opts: ['Goodbye', 'Please', 'Thanks', 'Hello'], ans: 2 },
          { q: 'How do you say "Goodbye"?', opts: ['Hola', 'Adiós', 'Mucho', 'Estás'], ans: 1 }
        ]
      },
      {
        id: 2,
        title: 'Numbers',
        desc: 'Count from 1 to 10',
        video: 'https://www.youtube.com/embed/eqwNy40q6vY',
        vocab: ['Uno - One', 'Dos - Two', 'Tres - Three', 'Cuatro - Four', 'Cinco - Five'],
        phrases: ['¿Cuánto cuesta? - How much?', '¿Qué hora es? - What time is it?'],
        quiz: [
          { q: 'What is "One" in Spanish?', opts: ['Dos', 'Uno', 'Tres', 'Cuatro'], ans: 1 },
          { q: 'What does "Tres" mean?', opts: ['One', 'Two', 'Three', 'Four'], ans: 2 },
          { q: 'How do you ask "How much?"', opts: ['¿Cómo estás?', '¿Cuánto cuesta?', '¿Qué tal?', '¿Dónde?'], ans: 1 }
        ]
      },
      {
        id: 3,
        title: 'Food & Dining',
        desc: 'Food vocabulary and restaurant phrases',
        video: 'https://www.youtube.com/embed/e28Q9kcE8dY',
        vocab: ['Agua - Water', 'Pan - Bread', 'Fruta - Fruit', 'Carne - Meat', 'Pescado - Fish'],
        phrases: ['Tengo hambre - I am hungry', 'La cuenta por favor - The bill please', 'Está delicioso - It is delicious'],
        quiz: [
          { q: 'What is "Water" in Spanish?', opts: ['Pan', 'Fruta', 'Agua', 'Leche'], ans: 2 },
          { q: 'What does "Pan" mean?', opts: ['Water', 'Bread', 'Fruit', 'Meat'], ans: 1 },
          { q: 'How do you say "I am hungry"?', opts: ['Tengo sed', 'Tengo hambre', 'Tengo frío', 'Tengo sueño'], ans: 1 }
        ]
      }
    ]
  },
  french: {
    name: 'French',
    flag: '🇫🇷',
    color: '#3498db',
    lessons: [
      {
        id: 1,
        title: 'Basics',
        desc: 'French fundamentals',
        video: 'https://www.youtube.com/embed/QOqBBlYMBPE',
        vocab: ['Bonjour - Hello', 'Merci - Thanks', 'Oui - Yes', 'Non - No', 'S il vous plaît - Please'],
        phrases: ['Comment allez-vous? - How are you?', 'Je ne comprends pas - I don t understand'],
        quiz: [
          { q: 'How do you say "Hello" in French?', opts: ['Merci', 'Bonjour', 'Oui', 'Au revoir'], ans: 1 },
          { q: 'What does "Merci" mean?', opts: ['Yes', 'No', 'Thanks', 'Hello'], ans: 2 },
          { q: 'What is "Yes" in French?', opts: ['Non', 'Oui', 'Merci', 'Bonjour'], ans: 1 }
        ]
      },
      {
        id: 2,
        title: 'Numbers',
        desc: 'French counting',
        video: 'https://www.youtube.com/embed/UsEz58BblMY',
        vocab: ['Un - One', 'Deux - Two', 'Trois - Three', 'Quatre - Four', 'Cinq - Five'],
        phrases: ['Combien ça coûte? - How much?', 'Je voudrais - I would like'],
        quiz: [
          { q: 'What is "One" in French?', opts: ['Deux', 'Un', 'Trois', 'Quatre'], ans: 1 },
          { q: 'What does "Trois" mean?', opts: ['One', 'Two', 'Three', 'Four'], ans: 2 },
          { q: 'How do you ask "How much?"', opts: ['Comment allez-vous?', 'Combien ça coûte?', 'Ça va?', 'Quoi?'], ans: 1 }
        ]
      }
    ]
  },
  german: {
    name: 'German',
    flag: '🇩🇪',
    color: '#f39c12',
    lessons: [
      {
        id: 1,
        title: 'Greetings',
        desc: 'German basics and greetings',
        video: 'https://www.youtube.com/embed/RuGmc662HDg',
        vocab: ['Hallo - Hello', 'Danke - Thanks', 'Ja - Yes', 'Nein - No', 'Bitte - Please'],
        phrases: ['Wie geht es dir? - How are you?', 'Es tut mir leid - I am sorry'],
        quiz: [
          { q: 'How do you say "Hello" in German?', opts: ['Danke', 'Hallo', 'Ja', 'Tschüss'], ans: 1 },
          { q: 'What does "Danke" mean?', opts: ['Yes', 'No', 'Thanks', 'Hello'], ans: 2 },
          { q: 'What is "Yes" in German?', opts: ['Nein', 'Ja', 'Danke', 'Bitte'], ans: 1 }
        ]
      },
      {
        id: 2,
        title: 'Numbers & Time',
        desc: 'German numbers and time expressions',
        video: 'https://www.youtube.com/embed/d2lJdpiIL1E',
        vocab: ['Eins - One', 'Zwei - Two', 'Drei - Three', 'Vier - Four', 'Fünf - Five'],
        phrases: ['Wie spät ist es? - What time is it?', 'Guten Morgen - Good morning'],
        quiz: [
          { q: 'What is "One" in German?', opts: ['Zwei', 'Eins', 'Drei', 'Vier'], ans: 1 },
          { q: 'What does "Drei" mean?', opts: ['One', 'Two', 'Three', 'Four'], ans: 2 },
          { q: 'How do you say "Good morning"?', opts: ['Guten Tag', 'Guten Morgen', 'Guten Abend', 'Gute Nacht'], ans: 1 }
        ]
      }
    ]
  },
  chinese: {
    name: 'Chinese',
    flag: '🇨🇳',
    color: '#e74c3c',
    lessons: [
      {
        id: 1,
        title: 'Basics',
        desc: 'Chinese fundamentals and greetings',
        video: 'https://www.youtube.com/embed/Tn_Q88z12_c',
        vocab: ['你好 (Nǐ hǎo) - Hello', '谢谢 (Xièxiè) - Thanks', '是 (Shì) - Yes', '不 (Bù) - No'],
        phrases: ['你好吗？(Nǐ hǎo ma?) - How are you?', '对不起 (Duìbuqǐ) - Sorry'],
        quiz: [
          { q: 'How do you say "Hello" in Chinese?', opts: ['谢谢', '你好', '是', '不'], ans: 1 },
          { q: 'What does "谢谢" mean?', opts: ['Hello', 'Yes', 'Thanks', 'No'], ans: 2 },
          { q: 'What is "Yes" in Chinese?', opts: ['不', '是', '谢谢', '你好'], ans: 1 }
        ]
      },
      {
        id: 2,
        title: 'Numbers',
        desc: 'Chinese numbers 1-10',
        video: 'https://www.youtube.com/embed/2eLPXUIdayI',
        vocab: ['一 (Yī) - One', '二 (Èr) - Two', '三 (Sān) - Three', '四 (Sì) - Four', '五 (Wǔ) - Five'],
        phrases: ['多少钱？(Duōshǎo qián?) - How much?', '我要这个 (Wǒ yào zhège) - I want this'],
        quiz: [
          { q: 'What is "One" in Chinese?', opts: ['二', '一', '三', '四'], ans: 1 },
          { q: 'What does "三" mean?', opts: ['One', 'Two', 'Three', 'Four'], ans: 2 },
          { q: 'How do you ask "How much?"', opts: ['你好吗？', '多少钱？', '你叫什么？', '这是什么？'], ans: 1 }
        ]
      }
    ]
  },
  japanese: {
    name: 'Japanese',
    flag: '🇯🇵',
    color: '#9b59b6',
    lessons: [
      {
        id: 1,
        title: 'Basics',
        desc: 'Japanese fundamentals',
        video: 'https://www.youtube.com/embed/bEUX9Q4F03E',
        vocab: ['こんにちは (Konnichiwa) - Hello', 'ありがとう (Arigatō) - Thanks', 'はい (Hai) - Yes', 'いいえ (Iie) - No'],
        phrases: ['お元気ですか？(Ogenki desu ka?) - How are you?', 'すみません (Sumimasen) - Excuse me'],
        quiz: [
          { q: 'How do you say "Hello" in Japanese?', opts: ['ありがとう', 'こんにちは', 'さようなら', 'はい'], ans: 1 },
          { q: 'What does "ありがとう" mean?', opts: ['Hello', 'Goodbye', 'Thanks', 'Yes'], ans: 2 },
          { q: 'What is "Yes" in Japanese?', opts: ['いいえ', 'はい', 'ありがとう', 'こんにちは'], ans: 1 }
        ]
      },
      {
        id: 2,
        title: 'Numbers',
        desc: 'Japanese numbers 1-10',
        video: 'https://www.youtube.com/embed/6gv0O7qrmi0',
        vocab: ['一 (Ichi) - One', '二 (Ni) - Two', '三 (San) - Three', '四 (Shi) - Four', '五 (Go) - Five'],
        phrases: ['いくらですか？(Ikura desu ka?) - How much?', 'これをください (Kore o kudasai) - Please give me this'],
        quiz: [
          { q: 'What is "One" in Japanese?', opts: ['二', '一', '三', '四'], ans: 1 },
          { q: 'What does "三" mean?', opts: ['One', 'Two', 'Three', 'Four'], ans: 2 },
          { q: 'How do you ask "How much?"', opts: ['お元気ですか？', 'いくらですか？', '何ですか？', 'どこですか？'], ans: 1 }
        ]
      }
    ]
  },
  hindi: {
    name: 'Hindi',
    flag: '🇮🇳',
    color: '#27ae60',
    lessons: [
      {
        id: 1,
        title: 'Basics',
        desc: 'Hindi fundamentals and greetings',
        video: 'https://www.youtube.com/embed/8e1hp2Wt-AM',
        vocab: ['नमस्ते (Namaste) - Hello', 'धन्यवाद (Dhanyavaad) - Thanks', 'हाँ (Haan) - Yes', 'नहीं (Nahin) - No'],
        phrases: ['आप कैसे हैं? (Aap kaise hain?) - How are you?', 'माफ कीजिए (Maaf kijiye) - Sorry'],
        quiz: [
          { q: 'How do you say "Hello" in Hindi?', opts: ['धन्यवाद', 'नमस्ते', 'हाँ', 'नहीं'], ans: 1 },
          { q: 'What does "धन्यवाद" mean?', opts: ['Hello', 'Yes', 'Thanks', 'No'], ans: 2 },
          { q: 'What is "Yes" in Hindi?', opts: ['नहीं', 'हाँ', 'धन्यवाद', 'नमस्ते'], ans: 1 }
        ]
      },
      {
        id: 2,
        title: 'Numbers',
        desc: 'Hindi numbers 1-10',
        video: 'https://www.youtube.com/embed/Y0MlUCqPJ6A',
        vocab: ['एक (Ek) - One', 'दो (Do) - Two', 'तीन (Teen) - Three', 'चार (Char) - Four', 'पाँच (Paanch) - Five'],
        phrases: ['कितना है? (Kitna hai?) - How much?', 'मुझे यह चाहिए (Mujhe yah chahiye) - I want this'],
        quiz: [
          { q: 'What is "One" in Hindi?', opts: ['दो', 'एक', 'तीन', 'चार'], ans: 1 },
          { q: 'What does "तीन" mean?', opts: ['One', 'Two', 'Three', 'Four'], ans: 2 },
          { q: 'How do you ask "How much?"', opts: ['आप कैसे हैं?', 'कितना है?', 'यह क्या है?', 'कहाँ है?'], ans: 1 }
        ]
      }
    ]
  },
  italian: {
    name: 'Italian',
    flag: '🇮🇹',
    color: '#8e44ad',
    lessons: [
      {
        id: 1,
        title: 'Greetings',
        desc: 'Italian basics and greetings',
        video: 'https://www.youtube.com/embed/1oaL0K3S8W0',
        vocab: ['Ciao - Hello/Goodbye', 'Grazie - Thanks', 'Sì - Yes', 'No - No', 'Per favore - Please'],
        phrases: ['Come stai? - How are you?', 'Mi scusi - Excuse me'],
        quiz: [
          { q: 'How do you say "Hello" in Italian?', opts: ['Grazie', 'Ciao', 'Sì', 'Arrivederci'], ans: 1 },
          { q: 'What does "Grazie" mean?', opts: ['Yes', 'No', 'Thanks', 'Hello'], ans: 2 },
          { q: 'What is "Yes" in Italian?', opts: ['No', 'Sì', 'Grazie', 'Ciao'], ans: 1 }
        ]
      }
    ]
  },
  korean: {
    name: 'Korean',
    flag: '🇰🇷',
    color: '#3498db',
    lessons: [
      {
        id: 1,
        title: 'Basics',
        desc: 'Korean fundamentals',
        video: 'https://www.youtube.com/embed/0ZhOeA0RD9o',
        vocab: ['안녕하세요 (Annyeonghaseyo) - Hello', '감사합니다 (Gamsahamnida) - Thanks', '네 (Ne) - Yes', '아니요 (Aniyo) - No'],
        phrases: ['어떻게 지내세요? (Eotteohge jinaeseyo?) - How are you?', '죄송합니다 (Joesonghamnida) - Sorry'],
        quiz: [
          { q: 'How do you say "Hello" in Korean?', opts: ['감사합니다', '안녕하세요', '네', '안녕히 가세요'], ans: 1 },
          { q: 'What does "감사합니다" mean?', opts: ['Hello', 'Yes', 'Thanks', 'No'], ans: 2 },
          { q: 'What is "Yes" in Korean?', opts: ['아니요', '네', '감사합니다', '안녕하세요'], ans: 1 }
        ]
      }
    ]
  },
  portuguese: {
    name: 'Portuguese',
    flag: '🇵🇹',
    color: '#27ae60',
    lessons: [
      {
        id: 1,
        title: 'Basics',
        desc: 'Portuguese fundamentals',
        video: 'https://www.youtube.com/embed/Y8KzQ2p8r4I',
        vocab: ['Olá - Hello', 'Obrigado - Thanks', 'Sim - Yes', 'Não - No', 'Por favor - Please'],
        phrases: ['Como você está? - How are you?', 'Desculpe - Sorry'],
        quiz: [
          { q: 'How do you say "Hello" in Portuguese?', opts: ['Obrigado', 'Olá', 'Sim', 'Adeus'], ans: 1 },
          { q: 'What does "Obrigado" mean?', opts: ['Yes', 'No', 'Thanks', 'Hello'], ans: 2 },
          { q: 'What is "Yes" in Portuguese?', opts: ['Não', 'Sim', 'Obrigado', 'Olá'], ans: 1 }
        ]
      }
    ]
  },
  russian: {
    name: 'Russian',
    flag: '🇷🇺',
    color: '#c0392b',
    lessons: [
      {
        id: 1,
        title: 'Basics',
        desc: 'Russian fundamentals',
        video: 'https://www.youtube.com/embed/kCgQRi0uQ2E',
        vocab: ['Здравствуйте (Zdravstvuyte) - Hello', 'Спасибо (Spasibo) - Thanks', 'Да (Da) - Yes', 'Нет (Net) - No'],
        phrases: ['Как дела? (Kak dela?) - How are you?', 'Извините (Izvinite) - Sorry'],
        quiz: [
          { q: 'How do you say "Hello" in Russian?', opts: ['Спасибо', 'Здравствуйте', 'Да', 'До свидания'], ans: 1 },
          { q: 'What does "Спасибо" mean?', opts: ['Hello', 'Yes', 'Thanks', 'No'], ans: 2 },
          { q: 'What is "Yes" in Russian?', opts: ['Нет', 'Да', 'Спасибо', 'Здравствуйте'], ans: 1 }
        ]
      }
    ]
  }
};

function App() {
  const [uiLang, setUiLang] = useState('en');
  const [selectedLang, setSelectedLang] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [progress, setProgress] = useState({});
  const [quizState, setQuizState] = useState({
    currentQuestion: 0,
    selectedOption: null,
    score: 0,
    showResult: false,
    quizCompleted: false
  });

  const t = translations[uiLang];

  // Load progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('lingualearn-progress');
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress));
    }
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem('lingualearn-progress', JSON.stringify(progress));
  }, [progress]);

  const isCompleted = (langKey, lessonId) => {
    return progress[langKey]?.[lessonId] || false;
  };

  const markComplete = (langKey, lessonId) => {
    setProgress(prev => ({
      ...prev,
      [langKey]: {
        ...prev[langKey],
        [lessonId]: true
      }
    }));
  };

  const startQuiz = (lesson) => {
    setCurrentQuiz(lesson);
    setQuizState({
      currentQuestion: 0,
      selectedOption: null,
      score: 0,
      showResult: false,
      quizCompleted: false
    });
  };

  const handleQuizAnswer = (optionIndex) => {
    setQuizState(prev => ({
      ...prev,
      selectedOption: optionIndex
    }));
  };

  const submitQuizAnswer = () => {
    const currentQ = currentQuiz.quiz[quizState.currentQuestion];
    const isCorrect = quizState.selectedOption === currentQ.ans;
    
    setQuizState(prev => ({
      ...prev,
      score: isCorrect ? prev.score + 1 : prev.score,
      showResult: true
    }));
  };

  const nextQuizQuestion = () => {
    const nextQuestion = quizState.currentQuestion + 1;
    
    if (nextQuestion < currentQuiz.quiz.length) {
      setQuizState(prev => ({
        ...prev,
        currentQuestion: nextQuestion,
        selectedOption: null,
        showResult: false
      }));
    } else {
      setQuizState(prev => ({
        ...prev,
        quizCompleted: true
      }));
      // Mark lesson as completed if score is good
      if (quizState.score >= currentQuiz.quiz.length * 0.7) {
        markComplete(selectedLang, currentQuiz.id);
      }
    }
  };

  const resetQuiz = () => {
    setQuizState({
      currentQuestion: 0,
      selectedOption: null,
      score: 0,
      showResult: false,
      quizCompleted: false
    });
  };

  const goHome = () => {
    setSelectedLang(null);
    setCurrentLesson(null);
    setCurrentQuiz(null);
  };

  const goToLessons = () => {
    setCurrentLesson(null);
    setCurrentQuiz(null);
  };

  const goToLesson = () => {
    setCurrentQuiz(null);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="hdr">
        <div className="hdr-con">
          <h1 className="title">🌍 {t.title}</h1>
          <select 
            className="lang-sel"
            value={uiLang}
            onChange={(e) => setUiLang(e.target.value)}
          >
            <option value="en">🇬🇧 English</option>
            <option value="es">🇪🇸 Español</option>
            <option value="fr">🇫🇷 Français</option>
            <option value="de">🇩🇪 Deutsch</option>
            <option value="it">🇮🇹 Italiano</option>
            <option value="zh">🇨🇳 中文</option>
            <option value="ja">🇯🇵 日本語</option>
            <option value="hi">🇮🇳 हिन्दी</option>
          </select>
        </div>
      </header>

      {/* Main Content */}
      <main className="main">
        {/* Home View */}
        {!selectedLang && !currentLesson && !currentQuiz && (
          <div className="home">
            <div className="hero">
              <h2 className="hero-title">{t.subtitle}</h2>
              <p className="hero-sub">{t.selectLearning}</p>
            </div>
            <div className="lang-grid">
              {Object.keys(content).map(key => (
                <button
                  key={key}
                  className="lang-card"
                  onClick={() => setSelectedLang(key)}
                  style={{ '--color': content[key].color }}
                >
                  <div className="lang-flag">{content[key].flag}</div>
                  <h3 className="lang-name">{content[key].name}</h3>
                  <p className="lang-count">{content[key].lessons.length} {t.lessons}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Lessons View */}
        {selectedLang && !currentLesson && !currentQuiz && (
          <div className="lessons">
            <div className="top-bar">
              <button className="back-btn" onClick={goHome}>
                ← {t.backToHome}
              </button>
              <h2 className="page-title">
                {content[selectedLang].flag} {content[selectedLang].name}
              </h2>
            </div>
            
            <div className="lesson-grid">
              {content[selectedLang].lessons.map((lesson, idx) => (
                <div key={lesson.id} className="lesson-card">
                  <div className="lesson-top">
                    <span className="lesson-num">{t.lesson} {idx + 1}</span>
                    {isCompleted(selectedLang, lesson.id) && (
                      <span className="check">✓</span>
                    )}
                  </div>
                  <h3 className="lesson-title">{lesson.title}</h3>
                  <p className="lesson-desc">{lesson.desc}</p>
                  <div className="lesson-actions">
                    <button
                      className="start-btn"
                      onClick={() => setCurrentLesson(lesson)}
                      style={{ '--color': content[selectedLang].color }}
                    >
                      {t.startLesson}
                    </button>
                    <button
                      className="quiz-btn"
                      onClick={() => startQuiz(lesson)}
                      style={{ '--color': content[selectedLang].color }}
                    >
                      {t.takeQuiz}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Lesson View */}
        {currentLesson && !currentQuiz && (
          <div className="lesson">
            <div className="top-bar">
              <button className="back-btn" onClick={goToLessons}>
                ← {t.lessons}
              </button>
              <h2 className="page-title">{currentLesson.title}</h2>
            </div>

            <div className="lesson-content">
              {/* Video */}
              <div className="video-box">
                <iframe
                  className="video"
                  src={currentLesson.video}
                  title={currentLesson.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Content */}
              <div className="content-grid">
                {/* Vocabulary */}
                <div className="box">
                  <h4 className="box-title">📝 {t.vocabulary}</h4>
                  <div className="item-list">
                    {currentLesson.vocab.map((item, i) => (
                      <div key={i} className="item">{item}</div>
                    ))}
                  </div>
                </div>

                {/* Phrases */}
                <div className="box">
                  <h4 className="box-title">💬 {t.phrases}</h4>
                  <div className="item-list">
                    {currentLesson.phrases.map((item, i) => (
                      <div key={i} className="item">{item}</div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="lesson-actions-bottom">
                <button
                  className="quiz-btn-bottom"
                  onClick={() => startQuiz(currentLesson)}
                  style={{ '--color': content[selectedLang].color }}
                >
                  {t.takeQuiz}
                </button>
                
                {!isCompleted(selectedLang, currentLesson.id) && (
                  <button
                    className="complete-btn"
                    onClick={() => markComplete(selectedLang, currentLesson.id)}
                    style={{ '--color': content[selectedLang].color }}
                  >
                    {t.markComplete}
                  </button>
                )}
                {isCompleted(selectedLang, currentLesson.id) && (
                  <div className="completed-msg">
                    ✓ {t.completed}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Quiz View */}
        {currentQuiz && (
          <div className="quiz-view">
            <div className="top-bar">
              <button className="back-btn" onClick={goToLesson}>
                ← {t.backToLesson}
              </button>
              <h2 className="page-title">
                {t.quiz}: {currentQuiz.title}
              </h2>
            </div>

            {!quizState.quizCompleted ? (
              <div className="quiz-container">
                <div className="quiz-progress">
                  {t.question} {quizState.currentQuestion + 1} {t.of} {currentQuiz.quiz.length}
                </div>

                <div className="question-box">
                  <div className="question">
                    {currentQuiz.quiz[quizState.currentQuestion].q}
                  </div>

                  <div className="options">
                    {currentQuiz.quiz[quizState.currentQuestion].opts.map((option, idx) => (
                      <button
                        key={idx}
                        className={`option ${quizState.selectedOption === idx ? 'selected' : ''} ${
                          quizState.showResult ? 
                            (idx === currentQuiz.quiz[quizState.currentQuestion].ans ? 'correct-ans' : 
                             quizState.selectedOption === idx ? 'wrong-ans' : '') : ''
                        }`}
                        onClick={() => !quizState.showResult && handleQuizAnswer(idx)}
                        disabled={quizState.showResult}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  {quizState.showResult && (
                    <div className={`feedback ${
                      quizState.selectedOption === currentQuiz.quiz[quizState.currentQuestion].ans ? 'correct' : 'incorrect'
                    }`}>
                      {quizState.selectedOption === currentQuiz.quiz[quizState.currentQuestion].ans ? t.correct : t.wrong}
                    </div>
                  )}

                  <button
                    className="submit-btn"
                    onClick={quizState.showResult ? nextQuizQuestion : submitQuizAnswer}
                    disabled={!quizState.showResult && quizState.selectedOption === null}
                    style={{ '--color': content[selectedLang].color }}
                  >
                    {quizState.showResult ? 
                      (quizState.currentQuestion < currentQuiz.quiz.length - 1 ? t.nextQuestion : t.finishQuiz) 
                      : t.submitAnswer}
                  </button>
                </div>
              </div>
            ) : (
              <div className="quiz-results">
                <div className="results-icon">🎉</div>
                <h3 className="results-title">{t.yourScore}</h3>
                
                <div className="score-display">
                  <div className="score-label">{t.yourScore}</div>
                  <div className="score-value">{quizState.score}</div>
                  <div className="score-percent">
                    {Math.round((quizState.score / currentQuiz.quiz.length) * 100)}%
                  </div>
                </div>

                <div className="results-actions">
                  <button
                    className="retry-btn"
                    onClick={resetQuiz}
                    style={{ '--color': content[selectedLang].color }}
                  >
                    {t.tryAgain}
                  </button>
                  <button
                    className="back-lesson-btn"
                    onClick={goToLesson}
                  >
                    {t.backToLesson}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .app {
          min-height: 100vh;
          background: #f8f9fa;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        /* Header */
        .hdr {
          background: white;
          border-bottom: 1px solid #e9ecef;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
        }

        .hdr-con {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1.2rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .title {
          font-size: 1.6rem;
          font-weight: 700;
          color: #2d3748;
        }

        .lang-sel {
          padding: 0.5rem 1rem;
          border: 2px solid #e9ecef;
          border-radius: 8px;
          background: white;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .lang-sel:hover {
          border-color: #cbd5e0;
        }

        .lang-sel:focus {
          outline: none;
          border-color: #667eea;
        }

        /* Main */
        .main {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }

        /* Home */
        .home {
          animation: fadeIn 0.4s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .hero {
          text-align: center;
          margin-bottom: 3rem;
        }

        .hero-title {
          font-size: 2.5rem;
          font-weight: 800;
          color: #2d3748;
          margin-bottom: 0.5rem;
        }

        .hero-sub {
          font-size: 1.1rem;
          color: #718096;
        }

        .lang-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.5rem;
        }

        .lang-card {
          background: white;
          border: 2px solid #e9ecef;
          border-radius: 16px;
          padding: 2rem;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s;
        }

        .lang-card:hover {
          transform: translateY(-4px);
          border-color: var(--color);
          box-shadow: 0 8px 24px rgba(0,0,0,0.1);
        }

        .lang-flag {
          font-size: 4rem;
          margin-bottom: 1rem;
        }

        .lang-name {
          font-size: 1.4rem;
          font-weight: 700;
          color: #2d3748;
          margin-bottom: 0.5rem;
        }

        .lang-count {
          color: #718096;
          font-size: 0.95rem;
        }

        /* Top Bar */
        .top-bar {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .back-btn {
          padding: 0.6rem 1.2rem;
          background: white;
          border: 2px solid #e9ecef;
          border-radius: 8px;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          color: #4a5568;
        }

        .back-btn:hover {
          background: #f7fafc;
          border-color: #cbd5e0;
        }

        .page-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: #2d3748;
        }

        /* Lessons */
        .lessons {
          animation: fadeIn 0.4s ease;
        }

        .lesson-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .lesson-card {
          background: white;
          border: 2px solid #e9ecef;
          border-radius: 16px;
          padding: 1.8rem;
          transition: all 0.3s;
        }

        .lesson-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.08);
        }

        .lesson-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .lesson-num {
          font-size: 0.85rem;
          font-weight: 600;
          color: #718096;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .check {
          width: 28px;
          height: 28px;
          background: #48bb78;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }

        .lesson-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: #2d3748;
          margin-bottom: 0.5rem;
        }

        .lesson-desc {
          color: #718096;
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }

        .lesson-actions {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .start-btn, .quiz-btn {
          width: 100%;
          padding: 0.9rem;
          background: var(--color);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .start-btn:hover, .quiz-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }

        /* Lesson View */
        .lesson {
          animation: fadeIn 0.4s ease;
        }

        .lesson-content {
          background: white;
          border: 2px solid #e9ecef;
          border-radius: 16px;
          padding: 2rem;
        }

        .video-box {
          position: relative;
          padding-bottom: 56.25%;
          height: 0;
          margin-bottom: 2rem;
          border-radius: 12px;
          overflow: hidden;
          background: #000;
        }

        .video {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        .content-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .box {
          background: #f7fafc;
          border-radius: 12px;
          padding: 1.5rem;
        }

        .box-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: #2d3748;
          margin-bottom: 1rem;
        }

        .item-list {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .item {
          background: white;
          padding: 0.8rem 1rem;
          border-radius: 8px;
          color: #4a5568;
          border: 1px solid #e9ecef;
        }

        .lesson-actions-bottom {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .quiz-btn-bottom, .complete-btn {
          width: 100%;
          padding: 1rem;
          background: var(--color);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .quiz-btn-bottom:hover, .complete-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }

        .completed-msg {
          text-align: center;
          padding: 1.5rem;
          background: #c6f6d5;
          color: #22543d;
          border-radius: 10px;
          font-weight: 600;
          font-size: 1.1rem;
        }

        /* Quiz Styles */
        .quiz-view {
          animation: fadeIn 0.4s ease;
        }

        .quiz-container {
          background: white;
          border: 2px solid #e9ecef;
          border-radius: 16px;
          padding: 2rem;
        }

        .quiz-progress {
          text-align: center;
          padding: 0.5rem 1.5rem;
          background: #f7fafc;
          border-radius: 20px;
          font-weight: 600;
          color: #4a5568;
          font-size: 0.95rem;
          margin-bottom: 2rem;
          display: inline-block;
        }

        .question-box {
          max-width: 700px;
          margin: 0 auto;
        }

        .question {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2d3748;
          margin-bottom: 2rem;
          text-align: center;
          line-height: 1.4;
        }

        .options {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .option {
          padding: 1.2rem 1.5rem;
          background: white;
          border: 2px solid #e9ecef;
          border-radius: 12px;
          font-size: 1.05rem;
          font-weight: 500;
          color: #4a5568;
          cursor: pointer;
          transition: all 0.2s;
          text-align: left;
        }

        .option:hover:not(:disabled) {
          border-color: #cbd5e0;
          background: #f7fafc;
          transform: translateX(4px);
        }

        .option.selected {
          border-color: #667eea;
          background: #eef2ff;
          color: #4c51bf;
        }

        .option.correct-ans {
          border-color: #48bb78;
          background: #c6f6d5;
          color: #22543d;
        }

        .option.wrong-ans {
          border-color: #f56565;
          background: #fed7d7;
          color: #742a2a;
        }

        .option:disabled {
          cursor: not-allowed;
        }

        .submit-btn {
          width: 100%;
          padding: 1rem;
          background: var(--color);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }

        .submit-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .feedback {
          text-align: center;
          padding: 1rem;
          border-radius: 10px;
          font-weight: 600;
          font-size: 1.1rem;
          margin-top: 1rem;
          animation: slideIn 0.3s ease;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .feedback.correct {
          background: #c6f6d5;
          color: #22543d;
        }

        .feedback.incorrect {
          background: #fed7d7;
          color: #742a2a;
        }

        .quiz-results {
          text-align: center;
          padding: 2rem;
          animation: fadeIn 0.5s ease;
        }

        .results-icon {
          font-size: 5rem;
          margin-bottom: 1rem;
        }

        .results-title {
          font-size: 2rem;
          font-weight: 700;
          color: #2d3748;
          margin-bottom: 2rem;
        }

        .score-display {
          background: #f7fafc;
          border-radius: 16px;
          padding: 2rem;
          margin-bottom: 2rem;
        }

        .score-label {
          font-size: 0.95rem;
          color: #718096;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 1rem;
        }

        .score-value {
          font-size: 3rem;
          font-weight: 800;
          color: #2d3748;
          margin-bottom: 0.5rem;
        }

        .score-percent {
          font-size: 1.5rem;
          font-weight: 600;
          color: #48bb78;
        }

        .results-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .retry-btn {
          padding: 1rem 2rem;
          background: var(--color);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .retry-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }

        .back-lesson-btn {
          padding: 1rem 2rem;
          background: white;
          color: #4a5568;
          border: 2px solid #e9ecef;
          border-radius: 10px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .back-lesson-btn:hover {
          background: #f7fafc;
          border-color: #cbd5e0;
        }
      `}</style>
    </div>
  );
}

export default App;