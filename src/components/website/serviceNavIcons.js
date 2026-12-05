import dispute from '@/assets/icons/icon-dispute.svg'
import corporate from '@/assets/icons/icon-corporate.svg'
import regulatory from '@/assets/icons/icon-regulatory.svg'
import scales from '@/assets/icons/icon-scales.svg'
import person from '@/assets/icons/icon-person.svg'
import briefcase from '@/assets/icons/icon-briefcase.svg'
import finance from '@/assets/icons/icon-finance.svg'
import document from '@/assets/icons/icon-document.svg'
import governance from '@/assets/icons/icon-governance.svg'
import crossBorder from '@/assets/icons/icon-cross-border.svg'

const ICONS = {
  dispute: { key: 'dispute', src: dispute, width: 22, height: 24 },
  corporate: { key: 'corporate', src: corporate, width: 22, height: 22 },
  regulatory: { key: 'regulatory', src: regulatory, width: 12, height: 20 },
  scales: { key: 'scales', src: scales, width: 22, height: 22 },
  person: { key: 'person', src: person, width: 20, height: 20 },
  briefcase: { key: 'briefcase', src: briefcase, width: 20, height: 20 },
  finance: { key: 'finance', src: finance, width: 20, height: 20 },
  document: { key: 'document', src: document, width: 18, height: 20 },
  governance: { key: 'governance', src: governance, width: 22, height: 22 },
  crossBorder: { key: 'crossBorder', src: crossBorder, width: 22, height: 22 },
}

const ICON_POOL = [
  ICONS.dispute,
  ICONS.corporate,
  ICONS.regulatory,
  ICONS.scales,
  ICONS.person,
  ICONS.briefcase,
  ICONS.finance,
  ICONS.document,
  ICONS.governance,
  ICONS.crossBorder,
]

const SLUG_ICONS = {
  'dispute-defense': ICONS.dispute,
  'corporate-finance': ICONS.finance,
  'ip-regulatory': ICONS.regulatory,
}

const KEYWORD_RULES = [
  {
    icon: ICONS.dispute,
    pattern:
      /(dispute|defense|defence|litigation|arbitration|mediation|claim|enforcement|rights?\s*enforcement|infringement|منازع|دفاع|تقاض|تحكيم|وساطة|دعوى|إنفاذ|حقوق)/i,
  },
  {
    icon: ICONS.governance,
    pattern:
      /(governance|board|risk\s*management|internal\s*control|aml|anti[\s-]?money|laundering|حوكمة|مجلس|مخاطر|غسيل|أموال)/i,
  },
  {
    icon: ICONS.regulatory,
    pattern:
      /(ip|intellectual|patent|trademark|copyright|regulatory|compliance|cyber|data[\s-]?protect|privacy|security|ملكية[\s-]?فكر|براءة|علامة|تنظيم|امتثال|خصوصية|سيبراني)/i,
  },
  {
    icon: ICONS.finance,
    pattern: /(finance|banking|investment|capital|funding|تمويل|مصارف|استثمار|رأس[\s-]?مال)/i,
  },
  {
    icon: ICONS.briefcase,
    pattern:
      /(business|corporate|commercial|company|contract|agency|franchise|distribution|supply|شركات|تجار|عقود|مؤسس|وكالة|امتياز)/i,
  },
  {
    icon: ICONS.corporate,
    pattern: /(real[\s-]?estate|construction|property|عقارات|إنشاء|بناء)/i,
  },
  {
    icon: ICONS.person,
    pattern:
      /(individual|personal|private\s*client|family|training|professional\s*development|أفراد|شخص|عائلي|تدريب|تطوير)/i,
  },
  {
    icon: ICONS.document,
    pattern:
      /(case\s*review|representation|existing\s*case|document|filing|notar|licensing|assignment|confidential|nda|مراجعة|تمثيل|وثائق|تسجيل|توثيق|ترخيص)/i,
  },
  {
    icon: ICONS.crossBorder,
    pattern: /(cross[\s-]?border|international|global|foreign|عابر|دولي|أجنبي)/i,
  },
  {
    icon: ICONS.scales,
    pattern:
      /(about|profile|firm|legal|counsel|advisory|administrative|consultancy|consulting|قانون|استشار|مكتب|إدار)/i,
  },
]

function hashString(value) {
  let hash = 0
  const text = String(value || '')
  for (let index = 0; index < text.length; index += 1) {
    hash = (hash * 31 + text.charCodeAt(index)) >>> 0
  }
  return hash
}

function pickByKeywords(slug, name) {
  const key = String(slug || '').toLowerCase().trim()
  if (key && SLUG_ICONS[key]) return SLUG_ICONS[key]

  const haystack = `${key} ${String(name || '').toLowerCase()}`
  for (const rule of KEYWORD_RULES) {
    if (rule.pattern.test(haystack)) return rule.icon
  }
  return null
}

function pickByHash(seed, usedKeys = null) {
  if (!ICON_POOL.length) return ICONS.scales
  const start = hashString(seed) % ICON_POOL.length

  if (!usedKeys || usedKeys.size === 0) {
    return ICON_POOL[start]
  }

  for (let offset = 0; offset < ICON_POOL.length; offset += 1) {
    const candidate = ICON_POOL[(start + offset) % ICON_POOL.length]
    if (!usedKeys.has(candidate.key)) return candidate
  }

  return ICON_POOL[start]
}

/**
 * Pick a compatible icon for one service automatically from slug/name.
 * Uses keyword matching when possible; otherwise a stable hash so the same
 * CMS service always gets the same glyph without admin setup.
 */
export function getServiceNavIcon(slug, index = 0, name = '') {
  const fromKeywords = pickByKeywords(slug, name)
  if (fromKeywords) return fromKeywords

  const seed = String(slug || name || `service-${index}`).toLowerCase()
  return pickByHash(seed)
}

/**
 * Assign icons across a list, preferring keyword matches and then unused pool
 * icons so adjacent CMS services stay visually distinct.
 */
export function assignServiceNavIcons(items = []) {
  const usedKeys = new Set()

  return (Array.isArray(items) ? items : []).map((item, index) => {
    const slug = item?.slug || item?.id || ''
    const name = item?.name || item?.title || ''
    const preferred = pickByKeywords(slug, name)

    let icon = preferred
    if (!icon || usedKeys.has(icon.key)) {
      const seed = String(slug || name || `service-${index}`).toLowerCase()
      icon = pickByHash(seed, usedKeys)
    }

    usedKeys.add(icon.key)
    return icon
  })
}
