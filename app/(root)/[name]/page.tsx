import { getCreatorByTag } from '@/actions'
import Link from 'next/link'
import { Metadata } from 'next'
import TipMe from '@/components/tipme'

type PageProps = {
  params: {
    name: string
  }
}

// Dynamic metadata generation for each tip page
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { name } = await params
  const creator = await getCreatorByTag(name)

  if (!creator) {
    return {
      title: 'TipMe - Creator Not Found',
      description: 'This creator does not exist on TipMe.',
    }
  }

  return {
    title: `Tip ${creator.display_name} (@${creator.tag_name}) | TipMe`,
    description: creator.bio
      ? creator.bio
      : `View the TipMe page for ${creator.display_name}.`,
    openGraph: {
      title: `${creator.display_name} (@${creator.tag_name}) | TipMe`,
      description: creator.bio
        ? creator.bio
        : `View the TipMe page for ${creator.display_name}.`,
      type: 'profile',
    },
    twitter: {
      card: 'summary',
      title: `${creator.display_name} (@${creator.tag_name}) | TipMe`,
      description: creator.bio
        ? creator.bio
        : `View the TipMe page for ${creator.display_name}.`,
    },
  }
}

export default async function TipMeProfilePage({ params }: PageProps) {
  const { name } = await params
  const creator = await getCreatorByTag(name)
  return (
    <div className='bg-[#0A0A0A] text-white antialiased min-h-screen'>
      {/* Navigation */}
      <nav className='border-b border-white/5'>
        <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>
          <Link href='/' className='flex items-center gap-2'>
            <div className='text-2xl font-semibold tracking-tighter'>TipMe</div>
          </Link>
          <Link
            href='/create'
            className='px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm hover:bg-white/10 transition-all'
          >
            Create your page
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <section className='relative overflow-hidden min-h-[calc(100vh-73px)]'>
        <div className='absolute inset-0 bg-gradient-to-b from-purple-500/5 via-transparent to-transparent pointer-events-none'></div>

        <div className='max-w-2xl mx-auto px-6 py-12 md:py-20 relative'>
          {/* Profile Section */}
          <div className='text-center mb-12'>
            <div className='w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 mx-auto mb-6 ring-4 ring-white/5'></div>
            <h1 className='text-4xl md:text-5xl font-semibold tracking-tight mb-3'>
              {creator?.display_name}
            </h1>
            <div className='flex items-center justify-center gap-2 text-gray-400 mb-4'>
              <span className='text-lg'>@{creator?.tag_name}</span>
            </div>
            <p className='text-lg text-gray-300 max-w-lg mx-auto leading-relaxed'>
              {creator?.bio}
            </p>
          </div>

          <div>
            <TipMe
              merchantName={creator?.display_name}
              merchantDescription={creator?.bio}
              merchantWallet={creator?.solana_wallet_address}
            />
          </div>

          {/* Footer Links */}
          <div className='mt-12 pt-8 border-t border-white/5 flex items-center justify-center gap-6 text-sm text-gray-500'>
            <Link
              href='/create'
              className='hover:text-gray-300 transition-colors'
            >
              Create your page
            </Link>
            <span>•</span>
            <a href='#' className='hover:text-gray-300 transition-colors'>
              Report
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
