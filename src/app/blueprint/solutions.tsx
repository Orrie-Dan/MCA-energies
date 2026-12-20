import type { ReactNode } from 'react'
import { Blueprint, type BlueprintCycle, type BlueprintMode, type BlueprintPart } from './blueprint'
import { Sheet, words, type T } from './sheet'
import { ThermalBlueprint } from './thermal'
import { RentalArt, RentalLabel } from './art/rental'
import { SolarArt, SolarLabel } from './art/solar'
import { GridArt, GridHotspots, GridLabel } from './art/grid'
import { MaintenanceArt, MaintenanceHotspots, MaintenanceLabel } from './art/maintenance'
import { EngineeringArt, EngineeringLabel } from './art/engineering'
import { SupplyArt, SupplyHotspots, SupplyLabel } from './art/supply'

/**
 * One interactive schematic per solution (ids match content.ts). Each entry
 * is configuration only: wording, modes, hotspots and playback. The shell,
 * sheet and CSS are shared. All drawings are illustrative: no ratings,
 * capacities, durations or project claims.
 */
type Spec = {
  label: string
  art: (t: T) => ReactNode
  title: string
  description: string
  modes: BlueprintMode[]
  steps?: boolean
  initialMode?: string
  parts?: (Omit<BlueprintPart, 'x' | 'y' | 'tx' | 'ty'>)[]
  hotspots?: { x: number; y: number; tx: number; ty: number }[]
  partModes?: string[]
  cycle?: BlueprintCycle
  modesLabel?: string
}

const specs: Record<string, (t: T) => Spec> = {
  rental: t => ({
    label: RentalLabel, art: t => <RentalArt t={t}/>,
    title: t('Illustrative fast-track power rental site'),
    description: t('Axonometric view of three containerised generation modules connected through distribution switchgear to the site load.'),
    steps: true, initialMode: 'energize', modesLabel: t('Stage'),
    modes: [
      { id: 'deploy', label: t('Deploy'), status: t('Module deployment'), title: t('Deploy modular units'),
        text: t('Containerised generation modules are positioned on the prepared site according to the required power configuration.') },
      { id: 'connect', label: t('Connect'), status: t('System connection'), title: t('Connect infrastructure'),
        text: t('Generation modules are interconnected with protection, controls and electrical distribution infrastructure.') },
      { id: 'energize', label: t('Energize'), status: t('Power delivery'), title: t('Energize the site'),
        text: t('Parallel generation modules supply electricity through distribution infrastructure to the customer’s site.') }
    ],
    cycle: { label: t('Replay'), interval: 2300 }
  }),
  solar: t => ({
    label: SolarLabel, art: t => <SolarArt t={t}/>,
    title: t('Illustrative solar and battery storage system'),
    description: t('Axonometric view of a solar array feeding an inverter, battery energy storage and the grid or site load, shown by day, in the evening and at night.'),
    modesLabel: t('Time of day'),
    modes: [
      { id: 'day', label: t('Daytime'), icon: '☀', status: t('Solar generation'), title: t('Generate and store'),
        text: t('Solar panels generate electricity for the connected load. Available surplus energy charges the battery storage system.') },
      { id: 'evening', label: t('Evening'), icon: '◐', status: t('Hybrid supply'), title: t('Balance the transition'),
        text: t('As solar production decreases, stored energy can supplement generation to meet the connected load.') },
      { id: 'night', label: t('Nighttime'), icon: '☾', status: t('Battery discharge'), title: t('Deliver stored energy'),
        text: t('When solar generation is unavailable, batteries can supply electricity within available capacity and operating limits.') }
    ],
    cycle: { label: t('Auto cycle'), interval: 4500, repeat: true }
  }),
  grid: t => ({
    label: GridLabel, art: t => <GridArt t={t}/>,
    title: t('Illustrative substation and grid connection'),
    description: t('Generation input passes through a power transformer and protection switchgear to a transmission line. A protection event opens the breaker and isolates the outgoing connection.'),
    modesLabel: t('Operating state'),
    parts: [
      { id: 'input', title: t('Generation input'), text: t('Electrical power enters the substation from the connected supply.') },
      { id: 'transformer', title: t('Power transformer'), text: t('Transformers adapt electrical voltage to the requirements of the connected distribution or transmission network.') },
      { id: 'switchgear', title: t('Protection and switchgear'), text: t('Switchgear controls electrical connections and enables protective isolation of affected circuits.') },
      { id: 'transmission', title: t('Transmission network'), text: t('Electrical infrastructure transfers power to the connected grid or distribution network.') }
    ],
    hotspots: GridHotspots,
    modes: [
      { id: 'normal', label: t('Normal operation'), status: t('Normal operation'), part: 'transformer',
        text: t('Transformers adapt electrical voltage to the requirements of the connected distribution or transmission network.') },
      { id: 'isolation', label: t('Protection event'), status: t('Protective isolation'), part: 'switchgear', title: t('Protective isolation'),
        text: t('The illustrative circuit breaker opens and interrupts power delivery through this outgoing connection. Upstream equipment remains energized.') }
    ]
  }),
  maintenance: t => ({
    label: MaintenanceLabel, art: t => <MaintenanceArt t={t}/>,
    title: t('Illustrative generating set inspection view'),
    description: t('A generating set with cooling, lubrication, engine, turbocharger and alternator inspection points, and illustrative condition indicators.'),
    modesLabel: t('Condition'),
    parts: [
      { id: 'cooling', title: t('Cooling system'), text: t('Inspect cooling circuits, heat exchangers and ventilation to support appropriate engine operating temperatures.') },
      { id: 'lubrication', title: t('Lubrication system'), text: t('Monitor lubricant condition, pressure and filtration to help protect moving mechanical components.') },
      { id: 'engine', title: t('Engine condition'), text: t('Regular condition assessments help identify abnormal operating behavior and support planned maintenance interventions.') },
      { id: 'turbo', title: t('Turbocharger'), text: t('Inspect air intake, exhaust and turbocharger components to support combustion performance.') },
      { id: 'alternator', title: t('Alternator'), text: t('Inspect electrical connections, insulation condition and generator components to support reliable power delivery.') }
    ],
    hotspots: MaintenanceHotspots,
    modes: [
      { id: 'normal', label: t('Normal operation'), status: t('Normal condition'), part: 'engine', title: t('Engine condition'),
        text: t('Regular condition assessments help identify abnormal operating behavior and support planned maintenance interventions.') },
      { id: 'inspect', label: t('Inspection required'), status: t('Inspection required'), part: 'engine', title: t('Condition review required'),
        text: t('An illustrative vibration anomaly highlights the need for technician assessment before determining the appropriate maintenance action.') }
    ]
  }),
  engineering: t => ({
    label: EngineeringLabel, art: t => <EngineeringArt t={t}/>,
    title: t('Illustrative power plant development sequence'),
    description: t('Axonometric site plan that builds up from planning to foundations and structure, equipment and roof, and finally the integrated electrical connection.'),
    steps: true, initialMode: 'integrate', modesLabel: t('Phase'),
    modes: [
      { id: 'plan', label: t('Plan'), status: t('Site planning'), title: t('Project planning'),
        text: t('Establish the site requirements, generation needs, infrastructure constraints and initial facility layout.') },
      { id: 'design', label: t('Design'), status: t('Engineering design'), title: t('Engineering design'),
        text: t('Develop equipment layouts, civil foundations, structural arrangements and technical interfaces.') },
      { id: 'build', label: t('Build'), status: t('Facility development'), title: t('Infrastructure development'),
        text: t('Bring the planned facility to life through structural development, equipment installation and supporting infrastructure.') },
      { id: 'integrate', label: t('Integrate'), status: t('System integration'), title: t('System integration'),
        text: t('Generation equipment, auxiliary systems and electrical infrastructure are brought together into an integrated energy facility.') }
    ],
    cycle: { label: t('Replay'), interval: 2300 }
  }),
  supply: t => ({
    label: SupplyLabel, art: t => <SupplyArt t={t}/>,
    title: t('Illustrative cylinder module components'),
    description: t('Exploded view of a cylinder head, piston rings, piston, connecting rod and cylinder liner, with a filter element and bearing, that closes into a conceptual assembly.'),
    modesLabel: t('View'),
    parts: [
      { id: 'head', title: t('Cylinder head'), text: t('Cylinder head assemblies and associated components support combustion chamber sealing and engine servicing.') },
      { id: 'rings', title: t('Piston rings'), text: t('Correctly specified piston rings support combustion sealing and lubricant control.') },
      { id: 'piston', title: t('Piston assembly'), text: t('Precision mechanical components support engine overhaul, replacement and planned maintenance requirements.') },
      { id: 'rod', title: t('Connecting rod'), text: t('Connecting rods transfer mechanical force between the piston and crankshaft. Replacement parts require verified compatibility.') },
      { id: 'liner', title: t('Cylinder liner'), text: t('Cylinder liners provide the working surface for piston movement and are important components in engine overhaul.') }
    ],
    hotspots: SupplyHotspots, partModes: ['exploded'],
    modes: [
      { id: 'exploded', label: t('Exploded view'), status: t('Exploded component view'), part: 'piston',
        text: t('Precision mechanical components support engine overhaul, replacement and planned maintenance requirements.') },
      { id: 'assembled', label: t('Assemble components'), status: t('Conceptual assembly'), title: t('Integrated component assembly'),
        text: t('Compatible, correctly specified components can support equipment servicing and reliable operation.') }
    ],
    cycle: { label: t('Replay'), interval: 1850, sequence: ['assembled', 'exploded', 'assembled'] }
  })
}

export const blueprintIds = ['thermal', ...Object.keys(specs)]

/** The interactive schematic for a solution id, or null if it has none.
    bare: drawing only, for cards that are links. */
export function SolutionBlueprint({ id, t, bare }: { id: string; t: T; bare?: boolean }) {
  if (id === 'thermal') return <ThermalBlueprint t={t} bare={bare}/>
  const make = specs[id]
  if (!make) return null
  const s = make(t)
  const n = String(blueprintIds.indexOf(id) + 1).padStart(2, '0')
  const parts = s.parts?.map((p, i) => ({ ...p, ...s.hotspots![i] }))
  return <Blueprint id={'bp-' + id} bare={bare} width={680} height={440} title={s.title} description={s.description}
    modes={s.modes} steps={s.steps} initialMode={s.initialMode} parts={parts} partModes={s.partModes}
    cycle={s.cycle} words={{ ...words(t), modes: s.modesLabel || t('View') }}>
    <Sheet id={id} width={680} height={440} label={t(s.label)}
      footer={t('ILLUSTRATIVE ENGINEERING — NOT TO SCALE')} sheet={'MCA ENERGIES · ' + n}/>
    <g className="bp-art">{s.art(t)}</g>
  </Blueprint>
}
