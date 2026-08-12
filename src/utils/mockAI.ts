import { generateId } from './store';
import type { ChapterSummary, MCQ } from './store';

// Simulate AI processing delay
function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Extract key sentences from text
function extractSentences(text: string): string[] {
  return text
    .split(/[।.!?\n]+/)
    .map(s => s.trim())
    .filter(s => s.length > 15);
}

// Check if text is Bangla
function isBangla(text: string): boolean {
  const banglaRegex = /[\u0980-\u09FF]/;
  return banglaRegex.test(text);
}

export async function generateSummary(chapterId: string, rawText: string): Promise<ChapterSummary> {
  await delay(1500);
  
  const sentences = extractSentences(rawText);
  const textIsBangla = isBangla(rawText);
  
  // Create summary from first few significant sentences
  const summaryParts = sentences.slice(0, Math.min(6, sentences.length));
  
  const keyPoints = sentences
    .filter(s => s.length > 20)
    .slice(0, 8)
    .map(s => s.length > 120 ? s.substring(0, 120) + '...' : s);

  // Extract potential definitions (sentences with "হলো", "বলে", "is", "are", "means")
  const definitions = sentences
    .filter(s => /হলো|বলে|হচ্ছে|is defined|is called|means|refers to/i.test(s))
    .slice(0, 5);
  
  if (definitions.length === 0 && sentences.length > 2) {
    definitions.push(sentences[0], sentences[1]);
  }

  // Extract potential formulas (lines with =, +, -, ×, etc.)
  const formulas = rawText
    .split('\n')
    .filter(line => /[=×÷∑∫√π²³]/.test(line) || /^[A-Z]\s*=/.test(line.trim()))
    .slice(0, 5);

  const summaryBangla = textIsBangla
    ? `📖 সারসংক্ষেপ:\n\n${summaryParts.map((s, i) => `${i + 1}. ${s}।`).join('\n\n')}\n\n${keyPoints.length > 3 ? `\nএই অধ্যায়ে মোট ${keyPoints.length}টি গুরুত্বপূর্ণ পয়েন্ট চিহ্নিত করা হয়েছে। নিয়মিত অনুশীলন করুন এবং MCQ প্র্যাকটিস করুন।` : ''}`
    : `📖 সারসংক্ষেপ:\n\nএই অধ্যায়ে নিম্নলিখিত বিষয়গুলো আলোচনা করা হয়েছে:\n\n${summaryParts.map((s, i) => `${i + 1}. ${s}.`).join('\n\n')}\n\nমোট ${keyPoints.length}টি মূল পয়েন্ট রয়েছে।`;

  const summaryEnglish = `📖 Summary:\n\nThis chapter covers the following topics:\n\n${summaryParts.map((s, i) => `${i + 1}. ${s}.`).join('\n\n')}\n\n${keyPoints.length} key points identified.`;

  return {
    id: generateId(),
    chapterId,
    summaryBangla,
    summaryEnglish,
    keyPoints,
    definitions: definitions.length > 0 ? definitions : ['কোনো নির্দিষ্ট সংজ্ঞা চিহ্নিত হয়নি।'],
    formulas: formulas.length > 0 ? formulas : [],
  };
}

export async function generateMCQs(chapterId: string, rawText: string): Promise<MCQ[]> {
  await delay(2000);
  
  const sentences = extractSentences(rawText);
  const textIsBangla = isBangla(rawText);
  const mcqs: MCQ[] = [];
  
  // Generate MCQs based on extracted sentences
  const numMCQs = Math.min(Math.max(5, Math.floor(sentences.length / 2)), 15);
  
  for (let i = 0; i < numMCQs && i < sentences.length; i++) {
    const sentence = sentences[i];
    const words = sentence.split(/\s+/).filter(w => w.length > 3);
    
    if (words.length < 3) continue;
    
    // Pick a key word to make a question about
    const keyWordIndex = Math.min(Math.floor(words.length / 2), words.length - 1);
    const keyWord = words[keyWordIndex];
    
    // Create question by replacing key word with blank
    const questionText = textIsBangla
      ? `নিচের কোনটি সঠিক? "${sentence.substring(0, Math.min(80, sentence.length))}${sentence.length > 80 ? '...' : ''}"`
      : `Which of the following is correct? "${sentence.substring(0, Math.min(80, sentence.length))}${sentence.length > 80 ? '...' : ''}"`;
    
    // Generate options
    const correctAnswer = keyWord;
    const otherWords = words.filter((_, idx) => idx !== keyWordIndex).slice(0, 3);
    while (otherWords.length < 3) {
      otherWords.push(textIsBangla ? `বিকল্প ${otherWords.length + 1}` : `Option ${otherWords.length + 1}`);
    }
    
    const correctPosition = Math.floor(Math.random() * 4);
    const options: string[] = [];
    let otherIdx = 0;
    
    for (let j = 0; j < 4; j++) {
      if (j === correctPosition) {
        options.push(correctAnswer);
      } else {
        options.push(otherWords[otherIdx] || `Option ${j + 1}`);
        otherIdx++;
      }
    }
    
    const explanationBangla = textIsBangla
      ? `সঠিক উত্তর: ${correctAnswer}। মূল বাক্য থেকে: "${sentence.substring(0, 100)}${sentence.length > 100 ? '...' : ''}"`
      : `সঠিক উত্তর: ${correctAnswer}। From the text: "${sentence.substring(0, 100)}${sentence.length > 100 ? '...' : ''}"`;
    
    mcqs.push({
      id: generateId(),
      chapterId,
      questionText,
      options,
      correctOption: correctPosition,
      explanationBangla,
    });
  }
  
  // Add some general knowledge style MCQs
  if (textIsBangla) {
    mcqs.push({
      id: generateId(),
      chapterId,
      questionText: 'এই অধ্যায়ের মূল বিষয়বস্তু কী?',
      options: [
        sentences[0]?.substring(0, 50) + '...' || 'বিকল্প ক',
        'উপরের কোনোটি নয়',
        sentences[Math.min(2, sentences.length - 1)]?.substring(0, 50) + '...' || 'বিকল্প গ',
        'সবগুলোই সঠিক'
      ],
      correctOption: 0,
      explanationBangla: `এই অধ্যায়ে "${sentences[0]?.substring(0, 60) || ''}" সম্পর্কে আলোচনা করা হয়েছে।`,
    });
  }
  
  return mcqs;
}

// Bangla TTS using browser's SpeechSynthesis API
export function speakBangla(text: string): SpeechSynthesisUtterance | null {
  if (!('speechSynthesis' in window)) return null;
  
  window.speechSynthesis.cancel();
  
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'bn-BD';
  utterance.rate = 0.9;
  utterance.pitch = 1;
  
  // Try to find a Bengali voice
  const voices = window.speechSynthesis.getVoices();
  const bnVoice = voices.find(v => v.lang.startsWith('bn'));
  if (bnVoice) {
    utterance.voice = bnVoice;
  }
  
  window.speechSynthesis.speak(utterance);
  return utterance;
}

export function stopSpeaking(): void {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

// Sample chapters for demo
export const sampleChapters = [
  {
    title: 'গতি (Motion) - পদার্থবিজ্ঞান',
    subject: 'Physics',
    text: `গতি হলো কোনো বস্তুর অবস্থানের পরিবর্তন। যখন কোনো বস্তু সময়ের সাথে সাথে তার অবস্থান পরিবর্তন করে, তখন তাকে গতিশীল বলা হয়। গতি পরিমাপের জন্য আমরা দূরত্ব, সরণ, দ্রুতি এবং বেগ ব্যবহার করি।

দূরত্ব হলো কোনো বস্তু যে পথ অতিক্রম করে তার মোট দৈর্ঘ্য। সরণ হলো প্রাথমিক অবস্থান থেকে চূড়ান্ত অবস্থান পর্যন্ত সরলরেখায় দূরত্ব এবং দিক।

দ্রুতি হলো একক সময়ে অতিক্রান্ত দূরত্ব। এটি একটি স্কেলার রাশি। বেগ হলো একক সময়ে সরণ। এটি একটি ভেক্টর রাশি।

ত্বরণ হলো একক সময়ে বেগের পরিবর্তনের হার। যদি বেগ বৃদ্ধি পায় তাহলে ত্বরণ ধনাত্মক এবং বেগ হ্রাস পেলে ত্বরণ ঋণাত্মক বা মন্দন।

নিউটনের গতিসূত্র তিনটি: প্রথম সূত্র - জড়তার সূত্র, দ্বিতীয় সূত্র - F = ma, তৃতীয় সূত্র - প্রতিটি ক্রিয়ার সমান ও বিপরীত প্রতিক্রিয়া আছে।`
  },
  {
    title: 'সালোকসংশ্লেষণ (Photosynthesis) - জীববিজ্ঞান',
    subject: 'Biology',
    text: `সালোকসংশ্লেষণ হলো সেই প্রক্রিয়া যার মাধ্যমে সবুজ উদ্ভিদ সূর্যালোকের সাহায্যে কার্বন ডাই-অক্সাইড ও পানি থেকে গ্লুকোজ এবং অক্সিজেন তৈরি করে।

সালোকসংশ্লেষণের সমীকরণ: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂

এই প্রক্রিয়ায় ক্লোরোফিল নামক সবুজ রঞ্জক পদার্থ অত্যন্ত গুরুত্বপূর্ণ ভূমিকা পালন করে। ক্লোরোফিল সূর্যালোক শোষণ করে এবং আলোক শক্তিকে রাসায়নিক শক্তিতে রূপান্তরিত করে।

সালোকসংশ্লেষণ দুটি পর্যায়ে সম্পন্ন হয়: আলোক পর্যায় এবং অন্ধকার পর্যায়। আলোক পর্যায়ে পানির অণু ভেঙে অক্সিজেন মুক্ত হয়। অন্ধকার পর্যায়ে কার্বন ডাই-অক্সাইড বিজারিত হয়ে গ্লুকোজ তৈরি হয়।

সালোকসংশ্লেষণের হার বিভিন্ন বাহ্যিক কারণ দ্বারা প্রভাবিত হয় যেমন আলোর তীব্রতা, তাপমাত্রা, কার্বন ডাই-অক্সাইডের ঘনত্ব এবং পানির প্রাপ্যতা।`
  }
];
