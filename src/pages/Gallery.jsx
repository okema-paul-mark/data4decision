import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'

const methodologyFlow = [
  'Research process',
  'Evaluation stage',
  'Data Management Process',
  'Kobo collect',
]

export default function MethodologyPage() {
  return (
    <>
      <Seo
        title="Methodology"
        description="D4D research and evaluation methodologies, data management, and training approach."
        path="/methodology"
      />
      <PageHeader
        eyebrow="Our Approach"
        title="Our approaches / methodology"
        subtitle="Research, evaluation, training and data management systems"
      />

      <section className="py-10 sm:py-12">
        <div className="container-page space-y-10">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-text sm:text-3xl">Research and Evaluations</h2>

            <p className="text-lg leading-8 text-text-muted">
              Our personnel are seasoned experts in both qualitative and quantitative research
              methodologies, and decide on appropriate approaches depending on the objectives of the
              study. The data from different sources are triangulated in order to have results that
              can support informed decisions. The consultancy firm is guided by international research
              standards such as the OECD/DAC criteria, and a clear guidance that helps the team
              coherently follow research processes during every assignment. D4D uses mobile
              technology - Kobo platforms to collect, store and manage research data, and this
              offers exceptional information security, data protection and real time access to data.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-semibold uppercase tracking-wide text-primary">
              Photo - Flow chart
            </h3>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {methodologyFlow.map((item) => (
                <div
                  key={item}
                  className="flex min-h-40 items-center justify-center rounded-card border border-border bg-background-light p-6 text-center text-base font-semibold text-text shadow-sm"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-text sm:text-3xl">Trainings (Short courses)</h2>

            <p className="text-lg leading-8 text-text-muted">
              D4D has developed training manuals for all the short courses offered with clear
              modules/content, eligibility criteria, career prospects. These modules are regularly
              updated based on the emerging trends and knowledge, to keep students up to date with
              the changing industry standards.
            </p>

            <p className="text-lg leading-8 text-text-muted">
              Finally, at the bidding stage or inception phase, D4D develops and submits to our
              esteemed clients Technical Proposal, Inception Report with detailed methodology and
              approaches in line with the study at hand (as per the Terms of Reference or SOW).
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
