export function TickerBar() {
  const items = [
    'FREE SHIPPING OVER €150',
    '100% AUTHENTICATED',
    'BELOW RESALE PRICE',
    'NEW DROPS EVERY WEEK',
    '30-DAY RETURNS',
  ]

  const tickerContent = items.join('  ·  ')

  return (
    <div className="h-11 overflow-hidden bg-brand-black">
      <div className="animate-marquee flex h-full items-center whitespace-nowrap">
        <span className="font-sans text-[13px] uppercase tracking-[0.12em] text-brand-gray-300">
          {tickerContent}  ·  {tickerContent}  ·  {tickerContent}  ·  {tickerContent}
        </span>
      </div>
    </div>
  )
}
