import axios from 'axios'
import hfClient from '../services/axios/axiosInstance'

export interface MoodItem {
  label: string
  score: number
}

const EMOTION_LABELS = [
  'joy',
  'sadness',
  'anger',
  'fear',
  'love',
  'surprise',
] as const

type EmotionLabel = (typeof EMOTION_LABELS)[number]

const EMOTION_LEXICON: Record<EmotionLabel, string[]> = {
  joy: [
    'happy', 'joy', 'joyful', 'glad', 'excited', 'great', 'good', 'wonderful',
    'amazing', 'awesome', 'fantastic', 'cheerful', 'delighted', 'pleased',
    'grateful', 'blessed', 'fun', 'laugh', 'laughing', 'smile', 'smiling',
    'optimistic', 'hopeful', 'proud', 'peaceful', 'relaxed', 'calm', 'win',
    'won', 'success', 'celebrate', 'thrilled', 'ecstatic', 'bright', 'nice',
    '😊', '😄', '😁', '🎉', '✨', '🥳',
    'خوشحال', 'شاد', 'عالی', 'خوب', 'خوبم', 'لذت', 'هیجان', 'موفق', 'امیدوار', 'آرام', 'خنده',
  ],
  sadness: [
    'sad', 'unhappy', 'depressed', 'down', 'cry', 'crying', 'tears', 'lonely',
    'alone', 'miss', 'missing', 'heartbroken', 'hurt', 'grief', 'sorrow',
    'miserable', 'tired', 'exhausted', 'hopeless', 'empty', 'broken', 'lost',
    'disappointed', 'regret', 'sorry', 'blue', 'gloomy', 'awful', 'bad',
    'terrible', 'horrible', 'upset', 'pain', 'suffering', 'burnout',
    '😢', '😭', '😔', '💔', '😞',
    'ناراحت', 'غمگین', 'غم', 'تنها', 'افسرده', 'گریه', 'خسته', 'ناامید', 'دلتنگ', 'شکسته', 'بد',
  ],
  anger: [
    'angry', 'mad', 'furious', 'rage', 'hate', 'annoyed', 'irritated',
    'frustrated', 'pissed', 'outraged', 'resent', 'bitter', 'hostile',
    'aggressive', 'scream', 'yell', 'stupid', 'idiot', 'unfair', 'fed up',
    'disgusted', 'annoying', 'aggravated', 'livid', 'enraged', 'temper',
    '😡', '🤬', '😠', '💢',
    'عصبانی', 'خشم', 'خشمگین', 'متنفر', 'کلافه', 'اعصاب', 'حرص', 'لعنت', 'تنفر',
  ],
  fear: [
    'afraid', 'scared', 'fear', 'terrified', 'anxious', 'anxiety', 'nervous',
    'worried', 'worry', 'panic', 'panicking', 'stressed', 'stress', 'dread',
    'frightened', 'phobia', 'insecure', 'uncertain', 'overwhelmed', 'tense',
    'uneasy', 'nightmare', 'threat', 'danger', 'risk', 'horrified',
    '😨', '😰', '😱', '😟',
    'ترس', 'میترسم', 'ترسیده', 'اضطراب', 'نگران', 'استرس', 'وحشت', 'پریشان', 'دلهره',
  ],
  love: [
    'love', 'loving', 'adore', 'affection', 'care', 'caring', 'romance',
    'romantic', 'crush', 'heart', 'sweetheart', 'darling', 'dear', 'cherish',
    'fond', 'devoted', 'passion', 'passionate', 'hug', 'kiss', 'warmth',
    'appreciate', 'beloved', 'kind', 'kindness', 'friendship', 'family',
    '❤️', '💕', '💖', '😍', '🥰',
    'عشق', 'عاشق', 'دوستت', 'محبت', 'مهربان', 'مهربانی', 'عزیز', 'دلبسته', 'قلبی',
  ],
  surprise: [
    'surprised', 'surprise', 'shocked', 'shock', 'amazed', 'astonished',
    'wow', 'unexpected', 'unbelievable', 'sudden', 'suddenly', 'stunned',
    'speechless', 'omg', 'whoa', 'incredible', 'mindblown', 'startled',
    'curious', 'wonder', 'miracle', 'plot twist',
    '😲', '😮', '🤯', '😳',
    'تعجب', 'متعجب', 'شوکه', 'شگفت', 'غافلگیر', 'باورنکردنی', 'واو', 'عجیب',
  ],
}

const NEGATIONS = new Set([
  'not', "don't", 'dont', 'never', 'no', "isn't", 'isnt', "aren't", 'arent',
  "wasn't", "weren't", "can't", 'cant', "won't", 'wont', 'hardly', 'barely',
  'نه', 'نیستم', 'نیست', 'نمی', 'ندارم',
])

const INTENSIFIERS = new Set([
  'very', 'really', 'so', 'extremely', 'super', 'deeply', 'totally',
  'completely', 'incredibly', 'too',
  'خیلی', 'واقعا', 'شدیدا', 'بی‌نهایت', 'کاملا',
])

const NEGATION_FLIP: Partial<Record<EmotionLabel, EmotionLabel>> = {
  joy: 'sadness',
  love: 'sadness',
  sadness: 'joy',
  fear: 'joy',
  anger: 'joy',
}

function normalizeAndSort(rawScores: Record<EmotionLabel, number>): MoodItem[] {
  const entries = EMOTION_LABELS.map((label) => ({
    label,
    raw: Math.max(rawScores[label] || 0, 0.01),
  }))
  const total = entries.reduce((sum, item) => sum + item.raw, 0)

  const items = entries
    .map((item) => ({
      label: item.label,
      score: Math.max(1, Math.round((item.raw / total) * 100)),
    }))
    .sort((a, b) => b.score - a.score)

  // Adjust top item by +/- delta so scores sum to 100 cleanly.
  const sum = items.reduce((acc, item) => acc + item.score, 0)
  if (sum !== 100 && items[0]) {
    items[0].score = Math.max(1, items[0].score + (100 - sum))
  }
  return items
}

/**
 * Built-in zero-cost emotion scorer supporting English and Persian text.
 */
export function analyzeMoodLocally(text: string): MoodItem[] {
  const scores: Record<EmotionLabel, number> = {
    joy: 0.2,
    sadness: 0.15,
    anger: 0.1,
    fear: 0.1,
    love: 0.15,
    surprise: 0.1,
  }

  const normalized = text.toLowerCase()
  const tokens = normalized.split(/[\s,.!?;:"'()\[\]{}،؛؟]+/).filter(Boolean)

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i]
    const prev1 = tokens[i - 1]
    const prev2 = tokens[i - 2]
    const isNegated = NEGATIONS.has(prev1) || NEGATIONS.has(prev2)
    const boost = INTENSIFIERS.has(prev1) || INTENSIFIERS.has(prev2) ? 1.8 : 1

    for (const label of EMOTION_LABELS) {
      const matched = EMOTION_LEXICON[label].some(
        (kw) => token === kw || (kw.length >= 4 && token.includes(kw))
      )
      if (!matched) continue

      const target = isNegated ? (NEGATION_FLIP[label] ?? label) : label
      scores[target] += 2.5 * boost
    }
  }

  // Also check emoji matches directly in the raw text.
  for (const label of EMOTION_LABELS) {
    for (const kw of EMOTION_LEXICON[label]) {
      if (/[^\w\s\u0600-\u06FF]/.test(kw) && text.includes(kw)) {
        scores[label] += 3
      }
    }
  }

  return normalizeAndSort(scores)
}

async function analyzeWithGroq(mood: string): Promise<MoodItem[] | null> {
  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) return null

  const prompt = `Classify the emotions in this text across these exact 6 labels: joy, sadness, anger, fear, love, surprise. Return ONLY valid JSON in this shape: {"scores":{"joy":0,"sadness":0,"anger":0,"fear":0,"love":0,"surprise":0}} where the 6 values are integers summing to 100. Text: ${JSON.stringify(mood)}`

  const res = await axios.post(
    'https://api.groq.com/openai/v1/chat/completions',
    {
      model: 'llama-3.1-8b-instant',
      temperature: 0,
      response_format: { type: 'json_object' },
      messages: [{ role: 'user', content: prompt }],
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      timeout: 6000,
    }
  )

  const content = res.data?.choices?.[0]?.message?.content
  if (!content) return null
  const parsed = JSON.parse(content)
  const rawScores = parsed?.scores as Record<EmotionLabel, number> | undefined
  if (!rawScores) return null
  return normalizeAndSort(rawScores)
}

async function analyzeWithHuggingFace(mood: string): Promise<MoodItem[] | null> {
  if (!process.env.HUGGINGFACE_API_TOKEN) return null

  const response = await hfClient.post(
    'https://router.huggingface.co/hf-inference/models/bhadresh-savani/distilbert-base-uncased-emotion',
    { inputs: mood },
    { timeout: 6500 }
  )

  const result = Array.isArray(response.data) ? response.data.flat() : []
  if (!result.length) return null

  return result
    .sort((a: any, b: any) => b.score - a.score)
    .map((item: any) => ({
      label: String(item.label).toLowerCase(),
      score: Math.round(Number(item.score) * 100),
    }))
}

/**
 * Detect mood emotions using free Groq LLM if configured, else Hugging Face,
 * and gracefully fall back to the built-in local emotion analyzer if external
 * inference requires billing (402) or is unavailable.
 */
export async function detectMoodEmotions(mood: string): Promise<{
  moods: MoodItem[]
  provider: 'groq' | 'huggingface' | 'local'
}> {
  try {
    const groqResult = await analyzeWithGroq(mood)
    if (groqResult) return { moods: groqResult, provider: 'groq' }
  } catch (err: any) {
    console.warn('Groq inference skipped:', err?.response?.status || err?.message)
  }

  try {
    const hfResult = await analyzeWithHuggingFace(mood)
    if (hfResult) return { moods: hfResult, provider: 'huggingface' }
  } catch (err: any) {
    console.warn(
      'Hugging Face inference skipped:',
      err?.response?.status || err?.message
    )
  }

  return { moods: analyzeMoodLocally(mood), provider: 'local' }
}
