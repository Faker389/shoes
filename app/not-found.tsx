import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-brand-black px-5">
      <h1 className="font-display text-[150px] leading-none text-white md:text-[200px]">404</h1>
      <p className="mt-4 font-display text-2xl uppercase tracking-wider text-brand-gray-500">
        PAGE NOT FOUND
      </p>
      <Link
        href="/"
        className="mt-10 flex h-12 items-center justify-center bg-brand-red px-10 font-display text-base tracking-wider text-white transition-colors hover:bg-brand-red-dark"
      >
        GO HOME
      </Link>
    </main>
  )
}
