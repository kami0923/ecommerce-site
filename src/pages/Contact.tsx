import { Container } from '@/components/common/Container'
import { FadeUp } from '@/components/animations/FadeUp'
import { ContactForm } from '@/components/sections/ContactForm'
import { MessageSquare } from 'lucide-react'

export const Contact = () => {
  return (
    <main className="pt-20">
      <section className="bg-secondary py-16 lg:py-24">
        <Container>
          <FadeUp delay={0.2} className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-primary">
              <MessageSquare size={16} className="text-accent" />
              Partner and customer support
            </div>
            <h1 className="text-5xl text-primary md:text-6xl lg:text-7xl">
              Get in touch with Hoorain’s Collection
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-600 md:text-xl">
              Whether you want to join from home, partner as a retailer, collaborate
              as a brand, or support as a donor, send us a message below.
            </p>
          </FadeUp>
        </Container>
      </section>

      <ContactForm />
    </main>
  )
}
