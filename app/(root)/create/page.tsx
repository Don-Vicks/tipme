'use client'
import React, { useState, useEffect } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  XCircle,
  Info,
  Copy,
} from 'lucide-react'
import clsx from 'clsx'
import { checkTag, createCreator } from '@/actions'

const SUGGESTED_NAMES = ['toly', 'kash', 'harri', 'zuby']

export default function CreatePage() {
  const [displayName, setDisplayName] = useState('')
  const [bio, setBio] = useState('')
  const [tag, setTag] = useState('')
  const [wallet, setWallet] = useState('')
  const [tagStatus, setTagStatus] = useState<null | true | false>(null)
  const [checkingTag, setCheckingTag] = useState(false)
  const [tagCheckMessage, setTagCheckMessage] = useState('')
  const [formError, setFormError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [created, setCreated] = useState(false)
  const [userPageUrl, setUserPageUrl] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!tag) {
      setTagStatus(null)
      setTagCheckMessage('')
      return
    }
    let ignore = false
    setCheckingTag(true)
    setTagStatus(null)
    setTagCheckMessage('')
    const check = setTimeout(async () => {
      const v = tag.toLowerCase()
      const isAvailable = await checkTag(v)
      if (!ignore) {
        setTagStatus(isAvailable)
        setTagCheckMessage(
          isAvailable
            ? `${window.location.host}/${v} is available!`
            : `This name is already taken. Try another one.`
        )
        setCheckingTag(false)
      }
    }, 600)
    return () => {
      ignore = true
      clearTimeout(check)
      setCheckingTag(false)
    }
  }, [tag])

  const handleTagInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.toLowerCase().replace(/[^a-z0-9]/g, '')
    setTag(value)
  }

  const handleSuggest = (name: string) => {
    setTag(name)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError('')
    if (!displayName.trim()) {
      setFormError('Display name is required.')
      return
    }
    if (!tag.trim()) {
      setFormError('Tag name is required.')
      return
    }
    if (!wallet.trim()) {
      setFormError('Solana wallet address is required.')
      return
    }
    if (![32, 44].includes(wallet.trim().length)) {
      setFormError('Enter a valid Solana wallet address.')
      return
    }
    if (tagStatus !== true) {
      setFormError('Tag name is not available.')
      return
    }

    setSubmitted(true)
    try {
      // Call the server action to create the creator
      const result = await createCreator({
        tagName: tag,
        displayName: displayName,
        bio,
        solanaWalletAddress: wallet,
      })

      // Instead of alert, show the success screen
      const url = `${
        typeof window === 'undefined'
          ? ''
          : window.location.protocol + '//' + window.location.host
      }/${tag}`
      setUserPageUrl(url)
      setCreated(true)
      setCopied(false)
    } catch (error: any) {
      setFormError(error?.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitted(false)
    }
  }

  const handleCopy = async () => {
    if (!userPageUrl) return
    try {
      await navigator.clipboard.writeText(userPageUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 1700)
    } catch {
      // ignore
    }
  }

  return (
    <div className='bg-[#0A0A0A] text-white antialiased min-h-screen'>
      {/* Navigation */}
      <nav className='border-b border-white/5'>
        <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>
          <a
            href='/'
            className='flex items-center gap-2 transition-opacity hover:opacity-80'
          >
            <div className='text-2xl font-semibold tracking-tighter'>TipMe</div>
          </a>
          <div className='flex items-center gap-4'>
            <a
              href='/'
              className='text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1 group'
            >
              <ArrowLeft className='w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200' />
              <span>Back</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <section className='relative overflow-hidden min-h-[calc(100vh-73px)] flex items-center'>
        <div className='absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-transparent pointer-events-none' />
        <div className='max-w-2xl mx-auto px-6 py-16 w-full relative'>
          {/* Progress Bar */}
          <div className='flex items-center justify-center gap-2 mb-12'>
            <div className='flex items-center gap-2'>
              <div
                className={clsx(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold shadow-lg transition duration-300',
                  created
                    ? 'bg-white/5 border border-green-400 text-green-300'
                    : 'bg-white text-black'
                )}
              >
                1
              </div>
              <span
                className={clsx(
                  'text-sm font-medium',
                  created && 'text-green-300'
                )}
              >
                Create profile
              </span>
            </div>
            <div className='w-12 h-px bg-white/10'></div>
            <div
              className='flex items-center gap-2'
              style={{ opacity: created ? 1 : 0.4 }}
            >
              <div
                className={clsx(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm',
                  created
                    ? 'bg-green-500 text-white shadow-lg'
                    : 'bg-white/5 border border-white/10'
                )}
              >
                2
              </div>
              <span
                className={clsx(
                  'text-sm',
                  created ? 'text-green-400 font-medium' : 'text-gray-500'
                )}
              >
                Launch
              </span>
            </div>
          </div>

          {created ? (
            <div className='bg-white/[0.02] border border-green-500/25 rounded-2xl p-8 md:p-12 shadow-xl flex flex-col items-center animate-[fadeIn_700ms_ease]'>
              <CheckCircle className='w-16 h-16 text-green-400 mb-4 drop-shadow-md animate-pulse' />
              <h1 className='text-3xl md:text-4xl font-bold mb-4 text-center text-green-100'>
                Success! Your tip page is live 🎉
              </h1>
              <div className='bg-[#10191e] border border-green-500/30 p-4 rounded-xl mt-4 w-full max-w-xl flex flex-col items-center shadow-inner'>
                <span className='block text-gray-400 text-sm mb-2'>
                  Your page&nbsp;link
                </span>
                <div className='flex gap-2 items-center w-full justify-center'>
                  <a
                    href={userPageUrl}
                    className='text-lg font-mono font-medium text-green-300 hover:underline break-all'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    {userPageUrl}
                  </a>
                  <button
                    type='button'
                    className={clsx(
                      'ml-2 p-2 rounded-lg hover:bg-green-500/10 transition',
                      copied ? 'bg-green-500/10' : ''
                    )}
                    aria-label='Copy link'
                    onClick={handleCopy}
                  >
                    <Copy
                      className={clsx(
                        'w-5 h-5',
                        copied ? 'text-green-300' : 'text-gray-300'
                      )}
                    />
                  </button>
                </div>
                {copied && (
                  <div className='text-green-300 text-xs mt-1 transition animate-[fadeIn_400ms_ease]'>
                    Link copied!
                  </div>
                )}
              </div>
              <div className='mt-8 mb-4 flex flex-col items-center'>
                <div className='text-base text-gray-200 mb-2'>
                  <strong>Get started:</strong>
                </div>
                <ul className='text-sm text-gray-400 list-disc pl-5 space-y-1 text-left max-w-md'>
                  <li>
                    Share your tip link on social media, streams, or anywhere
                    you connect with your community.
                  </li>
                  <li>Anyone can now give you tips on Solana directly.</li>
                  <li>
                    <span className='font-medium text-white'>
                      Keep your tip link safe!{' '}
                    </span>
                    <span>You’ll need it to log in and manage your page.</span>
                  </li>
                </ul>
              </div>
              <div className='mt-8 flex flex-col items-center gap-2 w-full'>
                <a
                  href={userPageUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='px-6 py-4 bg-green-400 text-black font-semibold text-lg rounded-xl transition-all shadow hover:bg-green-300 focus:outline-none focus:ring-2 ring-green-200 w-full max-w-md text-center'
                >
                  Visit your tip page
                </a>
                <a
                  href='/'
                  className='mt-3 px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/5 transition'
                >
                  Back to home
                </a>
              </div>
            </div>
          ) : (
            <>
              {/* Title */}
              <div className='text-center mb-12'>
                <h1 className='text-5xl md:text-6xl font-semibold tracking-tight mb-4'>
                  Create your tip profile
                </h1>
                <p className='text-lg text-gray-400 max-w-xl mx-auto'>
                  This will be your unique address where people can support you
                </p>
              </div>

              {/* FORM */}
              <form
                className={clsx(
                  'bg-white/[0.02] border border-white/5 rounded-2xl p-8 md:p-10 shadow-xl space-y-8 relative transition-all duration-700',
                  submitted && 'opacity-60 pointer-events-none'
                )}
                onSubmit={handleSubmit}
                autoComplete='off'
              >
                {/* Tag Name */}
                <div className='space-y-1'>
                  <label className='block text-sm font-medium text-gray-300 mb-2'>
                    Tag name{' '}
                    <span className='text-gray-600'>
                      (no spaces or punctuation)
                    </span>
                  </label>
                  <div className='relative'>
                    <span className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-mono text-lg pointer-events-none select-none'>
                      tipme.com/
                    </span>
                    <input
                      type='text'
                      placeholder='yourtag'
                      inputMode='text'
                      autoComplete='off'
                      maxLength={32}
                      className={clsx(
                        'w-full bg-white/5 border transition-all placeholder:text-gray-600 border-white/10 rounded-xl px-4 py-4 pl-[140px] text-lg font-mono focus:outline-none focus:border-white/30 text-white',
                        tagStatus === false && 'border-red-500/50',
                        tagStatus === true && 'border-green-500/40'
                      )}
                      value={tag}
                      onChange={handleTagInput}
                      aria-describedby='availability'
                      disabled={submitted}
                    />
                  </div>
                  <div
                    id='availability'
                    className='mt-3 flex items-start gap-2 min-h-[24px] transition-all duration-300'
                  >
                    {checkingTag && tag ? (
                      <span className='text-sm text-gray-400 animate-pulse'>
                        Checking availability...
                      </span>
                    ) : (
                      tag &&
                      (tagStatus === true ? (
                        <span
                          className={clsx(
                            'flex items-center gap-2 transition-all duration-300',
                            tagStatus === true && 'opacity-100 translate-y-0',
                            tagStatus !== true && 'opacity-0 -translate-y-1'
                          )}
                        >
                          <CheckCircle className='w-4 h-4 text-green-400 flex-shrink-0 transition-transform' />
                          <span className='text-sm text-green-400'>
                            {tagCheckMessage}
                          </span>
                        </span>
                      ) : tagStatus === false ? (
                        <span
                          className={clsx(
                            'flex items-center gap-2 transition-all duration-300',
                            tagStatus === false && 'opacity-100 translate-y-0',
                            tagStatus !== false && 'opacity-0 -translate-y-1'
                          )}
                        >
                          <XCircle className='w-4 h-4 text-red-400 flex-shrink-0 transition-transform' />
                          <span className='text-sm text-red-400'>
                            {tagCheckMessage}
                          </span>
                        </span>
                      ) : null)
                    )}
                  </div>
                </div>

                {/* Display name */}
                <div className='space-y-1'>
                  <label className='block text-sm font-medium text-gray-300 mb-2'>
                    Display name
                  </label>
                  <input
                    type='text'
                    placeholder='Your Name'
                    maxLength={80}
                    className='w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-lg focus:outline-none focus:border-white/30 transition-colors text-white placeholder:text-gray-600'
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    disabled={submitted}
                  />
                  <p className='mt-2 text-sm text-gray-500'>
                    This is how your name will appear to supporters
                  </p>
                </div>

                {/* Bio */}
                <div className='space-y-1'>
                  <label className='block text-sm font-medium text-gray-300 mb-2'>
                    Bio <span className='text-gray-500'>(optional)</span>
                  </label>
                  <textarea
                    placeholder='Tell your supporters what you create...'
                    rows={4}
                    maxLength={320}
                    className='w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-lg focus:outline-none focus:border-white/30 transition-colors text-white placeholder:text-gray-600 resize-none'
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    disabled={submitted}
                  />
                  <p className='mt-2 text-sm text-gray-500'>
                    Let people know what kind of content you create
                  </p>
                </div>

                {/* Solana Wallet */}
                <div className='space-y-2'>
                  <label className='block text-sm font-medium text-gray-300 mb-2'>
                    Solana wallet address
                  </label>
                  <input
                    type='text'
                    placeholder='Eg. 3k1nJfJL...X312m'
                    autoCorrect='off'
                    spellCheck={false}
                    maxLength={44}
                    className='w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-lg focus:outline-none focus:border-white/30 transition-colors text-white placeholder:text-gray-600 font-mono'
                    value={wallet}
                    onChange={(e) => setWallet(e.target.value)}
                    autoComplete='off'
                    disabled={submitted}
                  />
                  <p className='mt-2 text-sm text-gray-500'>
                    Funds go directly to this address
                  </p>
                </div>

                {/* Submit */}
                <div className='flex flex-col sm:flex-row gap-3'>
                  <button
                    type='submit'
                    className={clsx(
                      'flex-1 group px-6 py-4 bg-white text-black rounded-xl font-medium hover:bg-gray-100 transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-2 ring-blue-300 ring-offset-2 ring-offset-[#0a0a0a]',
                      submitted && 'opacity-80 pointer-events-none'
                    )}
                    disabled={submitted}
                  >
                    <span>
                      {submitted ? 'Creating profile...' : 'Create tip page'}
                    </span>
                    <ArrowRight
                      className={clsx(
                        'w-5 h-5 group-hover:translate-x-1 transition-transform duration-200',
                        submitted && 'animate-spin text-blue-500'
                      )}
                    />
                  </button>
                </div>
                {formError && (
                  <div className='bg-red-500/10 border border-red-500/20 rounded-lg p-3 mt-4 text-red-400 text-sm animate-shake'>
                    {formError}
                  </div>
                )}

                {/* Info Note */}
                <div className='mt-6 p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg animate-[fadeIn_700ms_ease]'>
                  <div className='flex gap-3'>
                    <Info className='w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5' />
                    <div className='text-sm text-gray-300'>
                      <span className='font-medium text-white'>
                        No login required.
                      </span>{' '}
                      You'll get a secure link to manage your tip page after
                      setup. Save it somewhere safe!
                    </div>
                  </div>
                </div>
              </form>

              {/* Popular Names */}
              <div className='mt-8 text-center'>
                <p className='text-sm text-gray-500 mb-3'>
                  Need inspiration? Here are some available names:
                </p>
                <div className='flex flex-wrap items-center justify-center gap-2'>
                  {SUGGESTED_NAMES.map((name) => (
                    <button
                      type='button'
                      key={name}
                      onClick={() => handleSuggest(name)}
                      className={clsx(
                        'px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300 hover:border-white/20 hover:bg-white/10 transition-all duration-150',
                        tag === name &&
                          'border-blue-500 bg-blue-500/10 text-white'
                      )}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </section>
      {/* Sleek Animations */}
      <style jsx global>{`
        @keyframes fadeIn {
          0% {
            opacity: 0;
            transform: scale(0.98);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-[fadeIn_700ms_ease] {
          animation: fadeIn 0.7s cubic-bezier(0.4, 0, 0.2, 1) both;
        }
        @keyframes fadeIn400 {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
        .animate-\[fadeIn_400ms_ease\] {
          animation: fadeIn400 0.4s ease both;
        }
        @keyframes shake {
          0% {
            transform: translateX(0);
          }
          20% {
            transform: translateX(-6px);
          }
          40% {
            transform: translateX(6px);
          }
          60% {
            transform: translateX(-4px);
          }
          80% {
            transform: translateX(4px);
          }
          100% {
            transform: translateX(0);
          }
        }
        .animate-shake {
          animation: shake 0.43s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
        }
      `}</style>
    </div>
  )
}
