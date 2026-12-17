import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'
import SectionTitle from '../components/common/SectionTitle'
import ValueCard from '../components/common/ValueCard'
import {
  coreValues,
  mission,
  vision,
  targetGroups,
  siteConfig,
  organisationHistory,
} from '../data/siteConfig'

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="Learn about D4D Consultancy, our company overview, vision, mission, and core values."
        path="/about"
      />
      <PageHeader
        eyebrow="About D4D"
        title="Who We Are"
        subtitle="Research, technology, and capacity building for resilient decision-making."
      />

      <section className="py-10 sm:py-12">
        <div className="container-page">
          <p className="mx-auto max-w-5xl text-base leading-8 text-text-muted sm:text-lg">
            Data for Decision (D4D) Consultancy is a multidisciplinary research firm, founded in 2020 in Juba, South Sudan by a team of enthusiastic young South Sudanese with the aim of bridging consultancy gaps through provision of tailored research services and capacity buildings to optimize business successes. Data for Decision (D4D) Consultancy prioritize quality services for its clients, to help revitalize their business operations, ensure system improvements and enhance adaptive learning. Our team of qualified personnel have diverse proficiencies with backgrounds in Statistics, Information Technology, Communications and Journalism, Economics, Human Resources Management, and are ready to serve you with diligence.
          </p>

          <div className="mx-auto mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="rounded-card border border-border bg-background-light p-4 sm:p-5">
              <h3 className="font-heading text-2xl font-bold text-primary">Vision</h3>
              <p className="mt-4 text-base text-text-muted">{vision}</p>
            </div>

            <div className="rounded-card border border-border bg-background-light p-4 sm:p-5">
              <h3 className="font-heading text-2xl font-bold text-primary">Mission</h3>
              <p className="mt-4 text-base text-text-muted">{mission.intro}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="container-page">
          <SectionTitle
            eyebrow="What Guides Us"
            title="Core Values"
          />
          <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-4">
            {coreValues.map((value) => (
              <ValueCard key={value.title} {...value} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="container-page">
          <SectionTitle
            eyebrow="Standards"
            title="Quality Assurance and Ethics"
          />

          <div className="mt-7 rounded-card border border-border bg-background-light p-6 sm:p-7">
            <ul className="list-disc space-y-3 pl-6 text-base leading-8 text-text-muted sm:text-lg">
              <li>Standard Operating Procedures (SOP)</li>
              <li>Evaluation standards; OECD/DAC</li>
              <li>Mobile Technology, Advanced Data Analytics Software</li>
              <li>Capacity Building and Refresher trainings to staff</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="container-page">
          <SectionTitle
            eyebrow="Registration"
            title="Legal Status and Registration"
          />

          <div className="mt-7 rounded-card border border-border bg-background-light p-6 sm:p-7">
            <p className="text-base leading-8 text-text-muted sm:text-lg">
              D4D is registered with South Sudan Ministry of Justice and Constitutional Affairs, with the Certificate of Incorporation (No. XXX), Ministry of Commerce with Operation License No XXX, South Sudan National Revenue Authority (SSNRA) with Tax Identification Number (TIN) XXXX.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
