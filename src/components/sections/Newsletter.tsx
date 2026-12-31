import { useState } from 'react'
import { Container } from '@/components/common/Container'
import { FadeUp } from '@/components/animations/FadeUp'
import { Button } from '@/components/common/Button'
import { Mail, Check } from 'lucide-react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'

export const Newsletter = () => {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [failed, setFailed] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setFailed(false)

    try {
      // Uses the contact form's email service, so the request reaches the same inbox.
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: 'Newsletter signup',
          email,
          subject: 'Newsletter signup',
          message: `Please add ${email} to the updates list.`,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      setEmail('')
      setIsSubmitted(true)
    } catch {
      setFailed(true)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="py-10 lg:py-10 bg-white">
      <Container>
        <FadeUp delay={0.2} className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <motion.div
              className="inline-flex items-center justify-center w-16 h-16 bg-secondary rounded-full mb-6"
              whileHover={{ scale: 1.1 }}
            >
              <Mail className="text-accent" size={32} />
            </motion.div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
              Stay Updated
            </h2>
            <p className="text-gray-600 text-lg">
              Subscribe for updates about women partner programs, donor opportunities,
              wholesale support, and brand collaborations.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-6">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              aria-label="Email address"
              autoComplete="email"
              required
              disabled={isSubmitted}
              className="flex-1 px-6 py-4 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-primary disabled:bg-gray-100"
            />
            <Button
              type="submit"
              size="lg"
              variant="primary"
              disabled={isLoading || isSubmitted}
            >
              {isLoading ? 'Subscribing...' : 'Subscribe'}
            </Button>
          </form>

          {isSubmitted && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center gap-2 text-accent font-medium"
              role="status"
            >
              <Check size={20} />
              Thanks. We have your request.
            </motion.div>
          )}

          {failed && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-center text-sm text-red-700">
              Your request couldn’t be sent. Please try again, or message us on WhatsApp.
            </p>
          )}

          <p className="text-center text-sm text-gray-500 mt-6">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </FadeUp>
      </Container>
    </section>
  )
}
