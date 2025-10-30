import TipMe from '@/components/tipme'
import {
  Sparkle,
  ArrowRight,
  Heart,
  Zap,
  ShieldOff,
  Link as LucideLink,
} from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <main className='bg-[#0A0A0A] text-white antialiased'>
      {/* Navigation */}
      <nav className='border-b border-white/5'>
        <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <div className='text-2xl font-semibold tracking-tighter'>TipMe</div>
          </div>
          <div className='flex items-center gap-4'>
            <a
              href='#how-it-works'
              className='text-sm text-gray-400 hover:text-white transition-colors'
            >
              How it works
            </a>
            <a
              href='#features'
              className='text-sm text-gray-400 hover:text-white transition-colors'
            >
              Features
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className='relative overflow-hidden'>
        <div className='absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-transparent pointer-events-none'></div>
        <div className='max-w-5xl mx-auto px-6 pt-24 pb-32 text-center relative'>
          <div className='inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-8'>
            <Sparkle className='w-4 h-4' />
            <span>No login required. Start in seconds.</span>
          </div>

          <h1 className='text-6xl md:text-7xl font-semibold tracking-tight mb-6 leading-[1.1]'>
            Support creators
            <br />
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400'>
              with a simple tip
            </span>
          </h1>

          <p className='text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed'>
            Create your tip name in seconds and start receiving tips instantly.
            No accounts, no hassle, no friction. Just pure support for what you
            create.
          </p>

          <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
            <Link
              href={'/create'}
              className='group px-8 py-4 bg-white text-black rounded-lg font-medium hover:bg-gray-100 transition-all flex items-center gap-2 w-full sm:w-auto justify-center shadow-lg shadow-white/10'
            >
              <span>Create your tip name</span>
              <ArrowRight className='w-5 h-5 group-hover:translate-x-1 transition-transform' />
            </Link>

            <Link
              href='/donvicks'
              passHref
              className='px-8 py-4 bg-white/5 text-white rounded-lg font-medium hover:bg-white/10 border border-white/10 transition-all flex items-center gap-2 w-full sm:w-auto justify-center'
            >
              <Heart className='w-5 h-5' />
              <span>Tip the developer</span>
            </Link>
          </div>

          <div className='mt-16 text-sm text-gray-500'>
            Trusted by thousands of creators worldwide
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id='features' className='border-t border-white/5 py-24'>
        <div className='max-w-6xl mx-auto px-6'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl md:text-5xl font-semibold tracking-tight mb-4'>
              Built for simplicity
            </h2>
            <p className='text-lg text-gray-400 max-w-2xl mx-auto'>
              Everything you need to start receiving tips, nothing you don't.
            </p>
          </div>

          <div className='grid md:grid-cols-3 gap-8'>
            {/* Feature 1 */}
            <div className='p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all'>
              <div className='w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6'>
                <Zap className='w-6 h-6 text-blue-400' />
              </div>
              <h3 className='text-xl font-semibold mb-3'>Instant setup</h3>
              <p className='text-gray-400 leading-relaxed'>
                Create your tip name in seconds. No forms, no verification, no
                waiting. Just claim your name and share.
              </p>
            </div>

            {/* Feature 2 */}
            <div className='p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all'>
              <div className='w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-6'>
                <ShieldOff className='w-6 h-6 text-purple-400' />
              </div>
              <h3 className='text-xl font-semibold mb-3'>No login required</h3>
              <p className='text-gray-400 leading-relaxed'>
                Forget passwords and accounts. Both creators and supporters can
                use TipMe without any registration.
              </p>
            </div>

            {/* Feature 3 */}
            <div className='p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all'>
              <div className='w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-6'>
                <LucideLink className='w-6 h-6 text-green-400' />
              </div>
              <h3 className='text-xl font-semibold mb-3'>Universal access</h3>
              <p className='text-gray-400 leading-relaxed'>
                Share your tip link anywhere. Social media, websites, streams -
                your supporters can tip you from anywhere.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id='how-it-works' className='border-t border-white/5 py-24'>
        <div className='max-w-4xl mx-auto px-6'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl md:text-5xl font-semibold tracking-tight mb-4'>
              How it works
            </h2>
            <p className='text-lg text-gray-400'>
              Three simple steps to start receiving tips
            </p>
          </div>

          <div className='space-y-12'>
            {/* Step 1 */}
            <div className='flex gap-6 items-start'>
              <div className='flex-shrink-0 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-semibold text-lg'>
                1
              </div>
              <div className='pt-2'>
                <h3 className='text-2xl font-semibold mb-2'>
                  Choose your tip name
                </h3>
                <p className='text-gray-400 text-lg leading-relaxed'>
                  Pick a unique name like tipme.com/yourname. It's your personal
                  tip address.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className='flex gap-6 items-start'>
              <div className='flex-shrink-0 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-semibold text-lg'>
                2
              </div>
              <div className='pt-2'>
                <h3 className='text-2xl font-semibold mb-2'>Share your link</h3>
                <p className='text-gray-400 text-lg leading-relaxed'>
                  Add it to your bio, videos, streams, or anywhere your audience
                  hangs out.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className='flex gap-6 items-start'>
              <div className='flex-shrink-0 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-semibold text-lg'>
                3
              </div>
              <div className='pt-2'>
                <h3 className='text-2xl font-semibold mb-2'>
                  Receive tips instantly
                </h3>
                <p className='text-gray-400 text-lg leading-relaxed'>
                  Your supporters can tip you directly - no login needed on
                  their end either.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='border-t border-white/5 py-24'>
        <div className='max-w-4xl mx-auto px-6 text-center'>
          <h2 className='text-4xl md:text-5xl font-semibold tracking-tight mb-6'>
            Ready to get started?
          </h2>
          <p className='text-xl text-gray-400 mb-12 max-w-2xl mx-auto'>
            Join thousands of creators who are already receiving tips on TipMe
          </p>

          <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
            <Link
              href={'/create'}
              className='group px-8 py-4 bg-white text-black rounded-lg font-medium hover:bg-gray-100 transition-all flex items-center gap-2 w-full sm:w-auto justify-center shadow-lg shadow-white/10'
            >
              <span>Create your tip name</span>
              <ArrowRight className='w-5 h-5 group-hover:translate-x-1 transition-transform' />
            </Link>

            <Link
              href='/donvicks'
              passHref
              className='px-8 py-4 bg-white/5 text-white rounded-lg font-medium hover:bg-white/10 border border-white/10 transition-all flex items-center gap-2 w-full sm:w-auto justify-center'
            >
              <Heart className='w-5 h-5' />
              <span>Tip the Developer</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='border-t border-white/5 py-12'>
        <div className='max-w-7xl mx-auto px-6'>
          <div className='flex flex-col md:flex-row justify-between items-center gap-6'>
            <div className='text-2xl font-semibold tracking-tighter'>TipMe</div>
            <div className='flex items-center gap-8'>
              <a
                href='#'
                className='text-sm text-gray-400 hover:text-white transition-colors'
              >
                About
              </a>
              <a
                href='#'
                className='text-sm text-gray-400 hover:text-white transition-colors'
              >
                Support
              </a>
              <a
                href='#'
                className='text-sm text-gray-400 hover:text-white transition-colors'
              >
                Privacy
              </a>
              <a
                href='#'
                className='text-sm text-gray-400 hover:text-white transition-colors'
              >
                Terms
              </a>
            </div>
          </div>
          <div className='text-center md:text-left mt-8 text-sm text-gray-500'>
            © 2024 TipMe. Making tipping simple for everyone.
          </div>
        </div>
      </footer>
    </main>
  )
}
