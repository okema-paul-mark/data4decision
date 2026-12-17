import { motion } from 'framer-motion'
import Button from '../common/Button'

export default function Hero() {
  return (
    <section className="relative flex min-h-[75vh] items-center overflow-hidden bg-primary-dark">
      <img
        src="/images/placeholders/d4d.jpeg"
        alt="Women and youth participating in an MKO community program"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-text/65" aria-hidden="true" />

      <div className="relative w-full">
        <div className="container-page py-20 text-white">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="w-full"
          >
            <h1 className="text-[clamp(1.8rem,4.5vw,3.5rem)] font-bold leading-tight text-white">
              Data-Driven Solutions. <span className="text-accent-light">Informed Decisions.</span><br />
              Real-World Impact.
            </h1>
            <p className="mt-6 max-w-3xl text-lg text-white/90 sm:text-xl">
              Data for Decision (D4D) Consultancy is a multidisciplinary research firm, founded in 2020 in Juba, South Sudan by a team of enthusiastic young South Sudanese with the aim of bridging consultancy gaps through provision of tailored research services and capacity buildings to optimize business successes.
            </p>
            <div className="mt-10 flex gap-3">
              <Button to="/about" variant="primary" size="md" className="sm:!px-8 sm:!py-3.5 sm:!text-base">
                Learn More
              </Button>
              <Button to="/contact" variant="outline" size="md" className="sm:!px-8 sm:!py-3.5 sm:!text-base">
                Get In Touch
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
