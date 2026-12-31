import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Container } from '@/components/common/Container'
import { Button } from '@/components/common/Button'
import { ChevronDown } from 'lucide-react'

export const HeroSection = () => {
  const navigate = useNavigate()

  const scrollToNextSection = () => {
    const element = document.getElementById('featured-collections')
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay: 0.2 },
    },
  }

  const descriptionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay: 0.4 },
    },
  }

  const buttonsVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay: 0.6 },
    },
  }

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-secondary to-white flex items-center justify-center overflow-hidden pt-16">
      <Container className="grid w-full items-center gap-12 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <motion.div
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          {/* Headline */}
          <motion.h1
            variants={titleVariants}
            className="text-5xl md:text-7xl text-primary mb-6 leading-tight"
          >
            Hoorain’s Collection
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={descriptionVariants}
            className="text-lg md:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed lg:mx-0 lg:text-xl"
          >
            Empowering women to start home-based businesses with zero investment,
            zero risk, brand support, and access to trusted fashion supply.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={buttonsVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <Button size="lg" variant="primary" onClick={scrollToNextSection}>
              Explore Our Model
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/contact')}>
              Become a Partner
            </Button>
          </motion.div>
        </motion.div>

        <div className="mx-auto grid w-full max-w-lg grid-cols-[1.35fr_1fr] items-end gap-4 lg:max-w-none">
          <img
            src="/images/optimized/insta1.jpg"
            alt="Embroidered clothes on a rail"
            width={933}
            height={1400}
            fetchPriority="high"
            className="aspect-[3/4] w-full rounded-lg object-cover"
          />
          <img
            src="/images/optimized/insta5.jpg"
            alt="Folded and hanging garments in warm colours"
            width={935}
            height={1400}
            className="mb-10 aspect-[3/4] w-full rounded-lg object-cover"
          />
        </div>
      </Container>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToNextSection}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-primary max-lg:hidden hover:text-accent transition-colors"
        aria-label="Scroll to next section"
      >
        <ChevronDown size={32} />
      </motion.button>
    </section>
  )
}
