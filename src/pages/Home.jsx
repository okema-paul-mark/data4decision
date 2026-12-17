import Seo from '../components/common/Seo'
import Hero from '../components/home/Hero'
import Statistics from '../components/home/Statistics'
import TeamSection from '../components/home/TeamSection'
import AboutPreview from '../components/home/AboutPreview'
import Programs from '../components/home/Programs'
import WhyChooseUs from '../components/home/WhyChooseUs'
import PreviousAssignments from '../components/home/PreviousAssignments'
import Partners from '../components/home/Partners'
import ContactPreview from '../components/home/ContactPreview'

export default function Home() {
  return (
    <>
      <Seo
        title="Home"
        description="D4Data Consultancy delivers research, data systems, and digital solutions that help organizations make evidence-based decisions in South Sudan and beyond."
        path="/"
      />
      <Hero />
      <Statistics />
      <AboutPreview />
      <Programs />
      <WhyChooseUs />
      <PreviousAssignments />
      <TeamSection />
      <Partners />
      <ContactPreview />
    </>
  )
}
