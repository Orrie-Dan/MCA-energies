import { useState } from 'react'

type OfficeDetails = {
  words:Record<string,string>; city:string; role:string; phone?:string; email?:string
  whatsapp?:string; mapPin?:string
}

export default function Office({words,city,role,phone,email,whatsapp,mapPin}:OfficeDetails) {
  const t=(v:string)=>words[v]||v
  const [open,setOpen] = useState(false)
  const location = encodeURIComponent(mapPin || city)
  return <div>
    <h3>{city}</h3>
    <p>{role}</p>
    <div className="officeLinks">
      {phone && <a href={'tel:'+phone.replace(/\s/g,'')}>{phone}</a>}
      {email && <a href={'mailto:'+email}>{email}</a>}
      {whatsapp && <a href={'https://wa.me/'+whatsapp.replace(/\D/g,'')}>{t("WhatsApp")} {city} ↗</a>}
      <button type="button" aria-expanded={open} onClick={()=>setOpen(!open)}>
        {t(open?'Hide map':mapPin?'View office map':'View city map')} · {city}
      </button>
    </div>
    {open && <>
      {!mapPin && <small>{t("City overview only. Office location awaiting confirmation.")}</small>}
      <iframe title={city+' '+t('map')} src={'https://www.google.com/maps?q='+location+'&output=embed'} />
    </>}
  </div>
}
