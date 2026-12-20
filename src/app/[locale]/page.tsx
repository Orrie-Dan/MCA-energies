import HomeLoader from '../capture/home-loader'
import { CapturedHome } from '../capture/home'
import { local, type PageProps } from '../local'


export function generateMetadata({params}:PageProps) {
  const { t } = local(params.locale)
  return {title:t("MCA Energies | Power systems for utilities and industry"),description:t("Explore thermal power, rental generators, solar and storage systems.")}
}

export default function Home({params}:PageProps){
 return (<>
   <HomeLoader />
   <CapturedHome locale={params.locale}/>
 </>)
}
