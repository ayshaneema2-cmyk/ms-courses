export type BatchCourse = 'ams' | 'zms' | 'rms' | 'junior';
export type BatchCode = 'AMS' | 'ZMS' | 'RMS' | 'FMS / LMS / DMS';

export interface BatchConfig {
  id: BatchCourse;
  code: BatchCode;
  gradeLabel: string;
  path: string;
  posterType: 'ams' | 'zms';
  posterAlt: string;
}

export const BATCH_CONFIGS: Record<BatchCourse, BatchConfig> = {
  ams: {
    id: 'ams',
    code: 'AMS',
    gradeLabel: 'Plus One',
    path: '/plus-one',
    posterType: 'ams',
    posterAlt: 'AMS Power Batch for Plus One Science Students — Admission Open Only @ ₹4499/-',
  },
  zms: {
    id: 'zms',
    code: 'ZMS',
    gradeLabel: 'Plus Two',
    path: '/plus-two',
    posterType: 'zms',
    posterAlt: 'ZMS Power Batch for Plus Two Science Students — Admission Open Only @ ₹4499/-',
  },
  rms: {
    id: 'rms',
    code: 'RMS',
    gradeLabel: 'SSLC',
    path: '/sslc',
    posterType: 'zms',
    posterAlt: 'RMS Power Batch for SSLC Students — Admission Open Only @ ₹4499/-',
  },
  junior: {
    id: 'junior',
    code: 'FMS / LMS / DMS',
    gradeLabel: '7, 8 and 9',
    path: '/class-7-8-9',
    posterType: 'zms',
    posterAlt: 'Class 7, 8 and 9 Power Batches',
  },
};

export const BATCH_OPTIONS: { id: BatchCourse; label: string }[] = [
  { id: 'ams', label: BATCH_CONFIGS.ams.gradeLabel },
  { id: 'zms', label: BATCH_CONFIGS.zms.gradeLabel },
  { id: 'rms', label: BATCH_CONFIGS.rms.gradeLabel },
  { id: 'junior', label: BATCH_CONFIGS.junior.gradeLabel },
];

export interface FeatureCardItem {
  id: string;
  title: string;
  subText: string;
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHY_CHOOSE_US_ROW_1: FeatureCardItem[] = [
  {
    id: 'daily-app-live',
    title: 'Daily App Live',
    subText: 'Learn live, every day and Stay Ahead',
    text: 'Learn daily with live classes, teacher interaction, and instant doubt support.',
  },
  {
    id: 'most-repeated-questions',
    title: 'Most Repeated Questions',
    subText: 'Practice questions that matter most.',
    text: 'Practice frequently asked questions and focus on important exam patterns.',
  },
  {
    id: 'three-level-questions',
    title: '3 Level Questions',
    subText: 'Learn, practice, and master better.',
    text: 'Improve step by step with Basic, Intermediate, and Advanced questions.',
  },
  {
    id: 'ms-prediction-live-1',
    title: 'MS Prediction Live',
    subText: 'Prepare with smart exam predictions.',
    text: 'Identify important topics and prepare smarter for your exams.',
  },
];

export const WHY_CHOOSE_US_ROW_2: FeatureCardItem[] = [
  {
    id: 'ms-unit-exams',
    title: 'MS Unit Exams',
    subText: 'Test your knowledge regularly.',
    text: 'Regular tests to check your progress and improve your performance.',
  },
  {
    id: 'three-set-model-questions',
    title: '3-Set Model Questions',
    subText: 'Practice more, perform better.',
    text: 'Practice three model question sets for better exam preparation.',
  },
  {
    id: 'ms-prediction-live-2',
    title: 'MS Prediction Live',
    subText: 'Focus on what matters in every subject.',
    text: 'Get subject-wise guidance on important topics and expected questions.',
  },
  {
    id: 'special-mentoring-support',
    title: 'Special Mentoring Support',
    subText: 'Personal guidance at every step.',
    text: 'Get personalized guidance, study support, and motivation throughout your journey.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is MS Solutions and who is it for ?',
    answer:
      'MS Solutions is a learning platform designed to support Plus One and Plus Two students with structured classes, exam preparation, practice, and academic guidance across different streams.',
  },
  {
    id: 'faq-2',
    question: 'Does MS Solutions offer both Science and Commerce batches?',
    answer:
      'Yes. MS Solutions offers dedicated learning programs for both Science and Commerce students, with stream-specific classes and preparation.',
  },
  {
    id: 'faq-3',
    question: 'What makes MS Solutions different from other tuition programs?',
    answer:
      'MS Solutions combines live learning, important questions, model exams, prediction sessions, regular assessments, and mentoring to provide students with complete academic support.',
  },
  {
    id: 'faq-4',
    question: 'Does MS Solutions provide live classes?',
    answer:
      'Yes. Students can attend live classes through the MS Solutions learning platform and learn directly from experienced educators.',
  },
  {
    id: 'faq-5',
    question: 'What subjects are available through MS Solutions?',
    answer:
      'MS Solutions offers subjects based on the selected stream, with dedicated programs for both Science and Commerce students.',
  },
  {
    id: 'faq-6',
    question: 'What is the MS Solutions Power Batch?',
    answer:
      'The Power Batch is a comprehensive learning program designed to provide students with regular classes, focused practice, exams, prediction sessions, and mentoring throughout their academic journey.',
  },
  {
    id: 'faq-7',
    question: 'Does MS Solutions offer a Commerce batch for Plus One students?',
    answer:
      'Yes. The Commerce batch is designed specifically for Plus One Commerce students, with structured classes and exam-oriented preparation.',
  },
  {
    id: 'faq-8',
    question: 'Does MS Solutions provide important and repeated questions?',
    answer:
      'Yes. Students receive carefully selected important and frequently asked questions to help them focus on key concepts and exam patterns.',
  },
  {
    id: 'faq-9',
    question: 'Are regular exams included in the MS Solutions batches?',
    answer:
      'Yes. Regular unit exams and model-question practice help students evaluate their preparation and improve their performance.',
  },
  {
    id: 'faq-10',
    question: 'Does MS Solutions provide subject-wise prediction sessions?',
    answer:
      'Yes. Subject-wise prediction sessions help students identify important topics and prioritize their revision before examinations.',
  },
  {
    id: 'faq-11',
    question: 'Is personal mentoring available at MS Solutions?',
    answer:
      'Yes. Special mentoring support helps students stay consistent, overcome academic difficulties, and receive guidance throughout their course.',
  },
  {
    id: 'faq-12',
    question: 'Can I access MS Solutions classes online?',
    answer:
      'Yes. MS Solutions provides an online learning experience through its learning platform, allowing students to attend classes and access study resources.',
  },
  {
    id: 'faq-13',
    question: 'Does MS Solutions provide both online and offline classes?',
    answer:
      'Depending on the batch, MS Solutions offers online learning along with offline sessions, giving students flexible options for their preparation.',
  },
  {
    id: 'faq-14',
    question: 'Is MS Solutions suitable for students who need extra academic support?',
    answer:
      'Yes. With structured classes, different levels of practice, regular assessments, and mentoring, MS Solutions helps students strengthen their fundamentals and improve their confidence.',
  },
  {
    id: 'faq-15',
    question: 'How can I join a Science or Commerce batch at MS Solutions?',
    answer:
      'You can contact the MS Solutions team to learn more about the available batches, admission process, fees, schedules, and learning options.',
  },
  {
    id: 'faq-16',
    question: 'Can MS Solutions help me prepare for Plus One and Plus Two exams?',
    answer:
      'Yes. The programs are designed to support students throughout their Plus One and Plus Two journey with continuous learning, revision, practice, and exam-focused preparation.',
  },
];

export function getFaqItems(batch: BatchCourse): FaqItem[] {
  if (batch === 'junior') {
    return [
      { id: 'junior-1', question: 'Which classes are covered?', answer: 'The FMS, LMS and DMS Power Batches support Class 7, Class 8 and Class 9 students respectively.' },
      { id: 'junior-2', question: 'What is included in the Power Batches?', answer: 'Students receive structured lessons, regular practice, exam preparation and academic guidance.' },
      { id: 'junior-3', question: 'How can I join a batch?', answer: 'Choose your class in the booking form and register your details to get started.' },
    ];
  }
  const { gradeLabel } = BATCH_CONFIGS[batch];
  return FAQ_ITEMS.map((item) => {
    if (item.id === 'faq-7') {
      return {
        ...item,
        question: `Does MS Solutions offer a Commerce batch for ${gradeLabel} students?`,
        answer: `Yes. The Commerce batch is designed specifically for ${gradeLabel} Commerce students, with structured classes and exam-oriented preparation.`,
      };
    }
    if (batch === 'rms') {
      if (item.id === 'faq-1') {
        return {
          ...item,
          answer:
            'MS Solutions is a learning platform designed to support SSLC students with structured classes, exam preparation, practice, and academic guidance across different subjects.',
        };
      }
      if (item.id === 'faq-16') {
        return {
          ...item,
          question: 'Can MS Solutions help me prepare for SSLC exams?',
          answer:
            'Yes. The programs are designed to support students throughout their SSLC journey with continuous learning, revision, practice, and exam-focused preparation.',
        };
      }
    }
    return item;
  });
}

export function getStreamOptions(batch: BatchCourse): string[] {
  if (batch === 'junior') return ['Class 7', 'Class 8', 'Class 9'];
  if (batch === 'rms') {
    return ['SSLC'];
  }
  const { gradeLabel } = BATCH_CONFIGS[batch];
  return [
    `${gradeLabel} Science`,
    `${gradeLabel} Commerce`,
    'Science (Bio-Maths)',
    'Science (Computer Science)',
    'Commerce (With Maths)',
    'Commerce (Without Maths)',
  ];
}
