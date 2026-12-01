import dispute from '@/assets/icons/icon-dispute.svg'
import corporate from '@/assets/icons/icon-corporate.svg'
import regulatory from '@/assets/icons/icon-regulatory.svg'
import scales from '@/assets/icons/icon-scales.svg'
import person from '@/assets/icons/icon-person.svg'
import briefcase from '@/assets/icons/icon-briefcase.svg'
import finance from '@/assets/icons/icon-finance.svg'
import document from '@/assets/icons/icon-document.svg'

const ICONS = {
  dispute: { src: dispute, width: 22, height: 24 },
  corporate: { src: corporate, width: 22, height: 22 },
  regulatory: { src: regulatory, width: 12, height: 20 },
  scales: { src: scales, width: 22, height: 22 },
  person: { src: person, width: 20, height: 20 },
  briefcase: { src: briefcase, width: 20, height: 20 },
  finance: { src: finance, width: 20, height: 20 },
  document: { src: document, width: 18, height: 20 },
}

const FALLBACK_ICONS = [
  ICONS.dispute,
  ICONS.corporate,
  ICONS.regulatory,
  ICONS.scales,
  ICONS.person,
  ICONS.briefcase,
  ICONS.finance,
]

const SLUG_ICONS = {
  'dispute-defense': ICONS.dispute,
  'corporate-finance': ICONS.finance,
  'ip-regulatory': ICONS.regulatory,
}

/**
 * Pick a distinct nav icon from slug / name keywords so CMS-added services
 * still get a sensible glyph instead of recycling the first three icons.
 */
export function getServiceNavIcon(slug, index = 0, name = '') {
  const key = String(slug || '').toLowerCase()
  if (key && SLUG_ICONS[key]) return SLUG_ICONS[key]

  const haystack = `${key} ${String(name || '').toLowerCase()}`

  if (/(real[\s-]?estate|construction|property)/.test(haystack)) return ICONS.corporate
  if (/(ip|intellectual|regulatory|compliance)/.test(haystack)) return ICONS.regulatory
  if (/(dispute|defense|defence|litigation)/.test(haystack)) return ICONS.dispute
  if (/(individual|personal|private\s*client)/.test(haystack)) return ICONS.person
  if (/(case\s*review|representation|existing\s*case)/.test(haystack)) return ICONS.document
  if (/(finance|banking|investment)/.test(haystack)) return ICONS.finance
  if (/(business|corporate)/.test(haystack)) return ICONS.briefcase
  if (/(about|profile|firm)/.test(haystack)) return ICONS.scales

  return FALLBACK_ICONS[index % FALLBACK_ICONS.length]
}
