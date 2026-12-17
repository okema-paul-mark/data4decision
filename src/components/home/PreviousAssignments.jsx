import { assignments } from '../../data/assignments'
import SectionTitle from '../common/SectionTitle'
import Card from '../common/Card'

export default function PreviousAssignments() {
  return (
    <section className="py-10 sm:py-12">
      <div className="container-page">
        <SectionTitle
          eyebrow="Previous Assignments"
          title="Selected Projects and Research Work"
          subtitle="A snapshot of the assignments that shaped our experience and strengthened our delivery model."
        />

        <div className="mt-7 overflow-hidden rounded-card border border-border bg-background-light">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-text">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">S/N</th>
                  <th className="px-4 py-3 font-semibold">Name of the Project</th>
                  <th className="px-4 py-3 font-semibold">Client (s)</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {assignments.map((item, index) => (
                  <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-background-light'}>
                    <td className="border-t border-border px-4 py-3 font-medium text-primary">{index + 1}</td>
                    <td className="border-t border-border px-4 py-3">{item.project}</td>
                    <td className="border-t border-border px-4 py-3">{item.client}</td>
                    <td className="border-t border-border px-4 py-3">{item.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
