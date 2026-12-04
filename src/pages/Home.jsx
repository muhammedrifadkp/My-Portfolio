import WorkStage from '../sections/WorkStage'
import Statement from '../sections/Statement'
import ClientLogos from '../sections/ClientLogos'
import WorkIndex from '../sections/WorkIndex'
import Process from '../sections/Process'
import Services from '../sections/Services'
import StackMarquee from '../sections/StackMarquee'
import AboutTeaser from '../sections/AboutTeaser'
import ClientReviews from '../sections/ClientReviews'
import Faq from '../sections/Faq'
import ContactBand from '../sections/ContactBand'

export default function Home() {
  return (
    <>
      <WorkStage />
      <Statement />
      <ClientLogos />
      <WorkIndex />
      <Process />
      <Services />
      <StackMarquee />
      <AboutTeaser />
      <ClientReviews />
      <Faq />
      <ContactBand />
    </>
  )
}
