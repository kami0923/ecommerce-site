import { Container } from '@/components/common/Container'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { contact } from '@/lib/contact'

const footerLinks = [
  {
    title: 'Platform',
    links: [
      { label: 'Women Partners', href: '/shop' },
      { label: 'Wholesale', href: '/shop' },
      { label: 'Donor Support', href: '/shop' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Send a Message', href: '/contact' },
      { label: 'Retail Partnership', href: '/contact' },
      { label: 'Brand Collaboration', href: '/contact' },
    ],
  },
]

const storeInfo = [
  { icon: MapPin, label: contact.address },
  { icon: Phone, label: contact.phone },
  { icon: Mail, label: contact.email },
  { icon: Clock, label: contact.hours },
]

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-200 bg-white text-primary">
      <Container>
        <div className="py-10 md:py-14">
          <div className="mb-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <h2 className="text-4xl text-primary">Hoorain’s Collection</h2>
              <p className="mt-4 max-w-xl leading-relaxed text-gray-600">
                A women empowerment and wholesale platform helping home-based
                entrepreneurs start with zero investment and zero risk.
              </p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-secondary p-5">
              <h3 className="mb-4 text-xl text-primary">Platform Details</h3>
              <div className="space-y-3">
                {storeInfo.map((item) => {
                  const Icon = item.icon
                  return (
                    <p key={item.label} className="flex gap-3 text-sm leading-relaxed text-gray-600">
                      <Icon size={18} className="mt-0.5 shrink-0 text-accent" />
                      {item.label}
                    </p>
                  )
                })}
              </div>
              <p className="mt-4 text-sm text-gray-600">Sample contact details.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 border-t border-gray-200 pt-10 md:grid-cols-3 md:gap-12">
            {footerLinks.map((column) => (
              <div key={column.title}>
                <h3 className="mb-5 text-sm font-bold uppercase tracking-wide text-primary">
                  {column.title}
                </h3>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith('http') ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-gray-600 transition-colors hover:text-primary"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          to={link.href}
                          className="text-sm text-gray-600 transition-colors hover:text-primary"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-6 border-t border-gray-200 pt-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-gray-600">
                &copy; {currentYear} Hoorain’s Collection. All rights reserved.
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Designed by Shoaib Ahmed for premium experiences.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}
