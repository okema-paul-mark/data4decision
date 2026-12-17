import { team } from '../../data/siteConfig'
import SectionTitle from '../common/SectionTitle'

export default function TeamSection() {
  return (
    <section className="bg-background-light py-10 sm:py-12">
      <div className="container-page">
        <SectionTitle
          eyebrow="Meet the Team"
          title="Leaders Delivery Expertise"
          subtitle="A multidisciplinary team focused on practical, evidence-driven outcomes."
        />
        <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {team.map((member) => (
            <div key={member.name} className="rounded-card border border-border bg-white p-4 sm:p-5">
              <div className="flex items-center gap-5">
                <img
                  src={member.photo ?? '/images/placeholders/director.svg'}
                  alt={member.name}
                  loading="lazy"
                  className="h-20 w-20 rounded-full object-cover shrink-0"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">{member.role}</p>
                  <h3 className="mt-1 font-heading text-xl font-bold text-primary">{member.name}</h3>
                </div>
              </div>
              <p className="mt-6 text-base text-text-muted">{member.bio}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {member.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-background-light px-3 py-1 text-xs font-medium text-text"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
