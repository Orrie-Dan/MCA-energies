export type Locale = 'en' | 'fr'
type Measurement = {
  value: number
  unit: 'MW' | 'kV' | 'Hz' | '%' | 'ft' | 'cylinders'
  qualifier?: 'approximately' | 'up to'
}
type Specification = { label: string; value: string | Measurement }
type Copy = {
  name: string
  application: string
  alt: string
  // Studio render on a transparent background: public/equipment/<id>.webp
  renderAlt: string
  specs: Specification[]
  pdf?: { filename: string; approved: boolean }
}
type Product = {
  id: string
  order: number
  featured: boolean
  image: string
  approved: boolean
  copy: { en: Copy; fr?: Copy }
}

const records: Product[] = [
  {
    id: 'dual', order: 1, featured: true, image: 'dual', approved: false,
    copy: { en: {
      name: 'Dual-fuel generating sets',
      application: 'Run on diesel alone or switch to natural gas with a diesel pilot as gas supply becomes available.',
      alt: 'Blue engine and generator mounted on a common frame',
      renderAlt: 'Dual-fuel generating set on a steel skid with gas pipework and control panels',
      specs: [
        { label: 'Output per set', value: { value: 3.3, unit: 'MW', qualifier: 'approximately' } },
        { label: 'Medium-speed engine', value: { value: 16, unit: 'cylinders' } },
        { label: 'Voltage', value: { value: 11, unit: 'kV' } },
        { label: 'Frequency', value: { value: 50, unit: 'Hz' } },
        { label: 'Gas share in dual-fuel mode', value: { value: 80, unit: '%', qualifier: 'approximately' } }
      ]
    } }
  },
  {
    id: 'container', order: 2, featured: true, image: 'container', approved: false,
    copy: { en: {
      name: 'Containerised gas-diesel generators',
      application: 'Deploy a packaged generator to cover a temporary supply gap or add capacity at a remote site.',
      alt: 'Open generator container showing the engine and service access',
      renderAlt: 'Containerised gas-diesel generator with its doors open on the engine',
      specs: [
        { label: 'Prime output per unit', value: { value: 1.6, unit: 'MW', qualifier: 'approximately' } },
        { label: 'ISO container', value: { value: 40, unit: 'ft' } },
        { label: 'Engine', value: 'Caterpillar 3516B' },
        { label: 'Gas substitution', value: { value: 70, unit: '%', qualifier: 'up to' } }
      ]
    } }
  },
  {
    id: 'diesel', order: 3, featured: false, image: 'plant', approved: false,
    copy: { en: {
      name: 'Diesel and HFO generating sets',
      application: 'Provide backup supply for an industrial facility or continuous power at an off-grid site.',
      alt: 'Industrial generation plant with engine halls and exhaust stacks',
      renderAlt: 'Diesel and heavy fuel oil generating set with radiator and control cabinet',
      specs: [
        { label: 'Fuel options', value: 'Diesel or heavy fuel oil' },
        { label: 'Duty', value: 'Standby or continuous' }
      ]
    } }
  },
  {
    id: 'balance', order: 4, featured: false, image: 'service', approved: false,
    copy: { en: {
      name: 'Balance of plant',
      application: 'Support engine operation with the auxiliary systems needed to start, cool and monitor a plant.',
      alt: 'Technician inspecting pipework and auxiliary systems alongside an engine',
      renderAlt: 'Balance-of-plant module with pumps, heat exchanger, pipework and cooling units',
      specs: [
        { label: 'Supply systems', value: 'Fuel, gas and compressed air' },
        { label: 'Thermal systems', value: 'Cooling and exhaust' },
        { label: 'Control and recovery', value: 'SCADA and black-start' }
      ]
    } }
  },
  {
    id: 'transformers', order: 5, featured: false, image: 'grid', approved: false,
    copy: { en: {
      name: 'Transformers and switchgear',
      application: 'Raise generator voltage for transmission and protect the connection to the grid.',
      alt: 'High-voltage transformer in a substation yard',
      renderAlt: 'Power transformer beside a row of switchgear cabinets',
      specs: [
        { label: 'Step-up voltage', value: { value: 225, unit: 'kV', qualifier: 'up to' } },
        { label: 'Switchgear', value: 'Medium voltage' },
        { label: 'Grid interface', value: 'Protection and metering' }
      ]
    } }
  },
  {
    id: 'solar', order: 6, featured: true, image: 'solar', approved: false,
    copy: { en: {
      name: 'Solar PV and battery storage',
      application: 'Combine solar generation with stored energy to supply hybrid or off-grid installations.',
      alt: 'Solar array alongside containerised battery storage',
      renderAlt: 'Solar panels above inverter cabinets beside a battery storage container',
      specs: [
        { label: 'Generation', value: 'Solar modules and inverters' },
        { label: 'Storage', value: 'Containerised batteries' },
        { label: 'Controls', value: 'Energy management' }
      ]
    } }
  },
  {
    id: 'parts', order: 7, featured: false, image: 'parts', approved: false,
    copy: { en: {
      name: 'Spare parts and service kits',
      application: 'Match replacement parts to the engine model and its maintenance interval.',
      alt: 'Filters, gaskets and piston rings arranged for servicing',
      renderAlt: 'Turbocharger, cylinder liners, pistons, filters, injectors and gaskets',
      specs: [
        { label: 'Routine service', value: 'Engine parts and filters' },
        { label: 'Major service', value: 'Overhaul kits' },
        { label: 'Inventory', value: 'Critical spares held in stock' }
      ]
    } }
  }
]

export function catalogue(locale: Locale, review = process.env.NODE_ENV === 'development' || process.env.MCA_REVIEW === '1') {
  return records.slice().sort((a,b) => a.order - b.order).flatMap(record => {
    const copy = record.copy[locale]
    if (!copy) return []
    const { id, image, featured, approved } = record
    return [{ id, image, featured, approved, ...copy, specs: approved || review ? copy.specs : [] }]
  })
}

export function enquiryPath(locale: Locale, id = '') {
  const valid = records.some(record => record.id === id)
  return '/' + locale + '/contact/' + (valid ? '?equipment=' + encodeURIComponent(id) : '')
}

export function formatSpec(value: Specification['value'], locale: Locale) {
  if (typeof value === 'string') return value
  const prefix = value.qualifier === 'approximately' ? '≈ ' :
    value.qualifier === 'up to' ? (locale === 'fr' ? 'Jusqu’à ' : 'Up to ') : ''
  return prefix + new Intl.NumberFormat(locale).format(value.value) +
    (value.unit === '%' && locale === 'en' ? '' : ' ') + (locale === 'fr' && value.unit === 'cylinders' ? 'cylindres' : value.unit)
}
