import Link from 'next/link'

export default function EmptyState({
  title,
  text,
  action,
  href,
  icon = 'bag',
}: {
  title: string
  text: string
  action?: string
  href?: string
  icon?: 'bag' | 'heart' | 'search' | 'orders'
}) {
  const paths: Record<string, React.ReactNode> = {
    bag: (
      <>
        <path d="M6 7h12l-1 12H7L6 7Z" />
        <path d="M9 7a3 3 0 0 1 6 0" />
      </>
    ),
    heart: <path d="M12 20s-7-4.35-7-9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 15.65 12 20 12 20Z" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" strokeLinecap="round" />
      </>
    ),
    orders: (
      <>
        <path d="M7 4h10v16l-5-3-5 3V4Z" />
      </>
    ),
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-[10px] border border-dashed border-line bg-surface px-6 py-16 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-sand text-accent">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          {paths[icon]}
        </svg>
      </span>
      <h2 className="mt-5 text-[18px] font-semibold">{title}</h2>
      <p className="mt-2 max-w-sm text-[14px] leading-7 text-muted">{text}</p>
      {action && href && (
        <Link href={href} className="btn btn-primary mt-6">
          {action}
        </Link>
      )}
    </div>
  )
}
