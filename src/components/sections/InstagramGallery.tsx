import { Container } from '@/components/common/Container'
import { FadeUp } from '@/components/animations/FadeUp'
import { StaggerContainer } from '@/components/animations/StaggerContainer'
import { ImageZoom } from '@/components/animations/ImageZoom'
import { motion } from 'framer-motion'

const instagramPosts = [
  { id: 1, image: '/images/optimized/insta1.jpg', alt: 'Embroidered clothes on a rail' },
  { id: 2, image: '/images/optimized/insta2.jpg', alt: 'White shirts on a rail' },
  { id: 3, image: '/images/optimized/insta3.jpg', alt: 'A wardrobe of patterned clothes' },
  { id: 4, image: '/images/optimized/insta4.jpg', alt: 'Patterned shirts on hangers' },
  { id: 5, image: '/images/optimized/insta5.jpg', alt: 'Blouses and denim on hangers' },
  { id: 6, image: '/images/optimized/insta6.jpg', alt: 'Folded knitwear and leather accessories' },
]

export const InstagramGallery = () => {
  return (
    <section className="py-20 lg:py-32 bg-secondary">
      <Container>
        <FadeUp delay={0.2} className="mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4 text-center">
            Style Inspiration
          </h2>
          <p className="text-center text-gray-600 text-lg max-w-2xl mx-auto">
            Fabrics, colours and pieces we love.
          </p>
        </FadeUp>

        <StaggerContainer staggerChildren={0.05} className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {instagramPosts.map((post) => (
            <motion.div
              key={post.id}
              className="group relative overflow-hidden rounded-lg aspect-square"
              whileHover={{ scale: 1.02 }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { duration: 0.5 },
                },
              }}
            >
              <ImageZoom
                src={post.image}
                alt={post.alt}
                className="w-full h-full"
              />
            </motion.div>
          ))}
        </StaggerContainer>

      </Container>
    </section>
  )
}
