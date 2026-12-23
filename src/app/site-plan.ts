export const capacities = ['Under 1 MW','1–10 MW','10–50 MW','Over 50 MW','Not sure yet']
export const timings = ['As soon as possible','Within 6 months','6–12 months','Planning ahead']
export const fields = [
  {key:'industry', label:'Industry', options:['Mining','Manufacturing','Utility','Other']},
  {key:'capacity', label:'Approximate capacity', options:capacities},
  {key:'fuel', label:'Available fuel', options:['Diesel','Natural gas','Diesel and gas','No fuel on site','Not sure yet']},
  {key:'grid', label:'Grid access', options:['Connected','Unreliable','Off-grid','Connection planned']},
  {key:'timing', label:'When do you need it?', options:timings},
]

export function readPlan(params:URLSearchParams) {
  const values = fields.map(({key,options}) => options.find(v=>v===params.get(key)))
  if (values.some(v=>!v)) return
  const [industry,capacity,fuel,grid,timing] = values
  return {capacity:capacity!, timing:timing!, notes:`Industry: ${industry}\nAvailable fuel: ${fuel}\nGrid access: ${grid}`}
}
