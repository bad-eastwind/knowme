import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useMediaQuery } from '../hooks'

const ease = [0.16, 1, 0.3, 1] as const

/** How a rotating word leaves and arrives: a rise through the mask, or a cross-fade under reduced motion. */
const rise = {
  initial: { y: '105%' },
  animate: { y: '0%', transition: { duration: 0.6, ease } },
  exit: { y: '-105%', transition: { duration: 0.32, ease: [0.7, 0, 0.84, 0] } },
} as const
const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
} as const

/**
 * Cycles words inside a Display line's mask: the old word rises out, the next rises in. Under reduced
 * motion the words still change (they are content: every visitor should see each role) but cross-fade
 * in place, as iOS itself does with Reduce Motion on. Each word carries `.ghost` itself, since a
 * transformed child would not be painted by its parent's clipped-text gradient.
 */
function Rotator({ words, start = 1800, every = 2600 }: { words: readonly string[]; start?: number; every?: number }) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (words.length < 2) return
    let id: number | undefined
    const t = window.setTimeout(() => {
      setI((n) => (n + 1) % words.length)
      id = window.setInterval(() => setI((n) => (n + 1) % words.length), every)
    }, start)
    return () => {
      window.clearTimeout(t)
      window.clearInterval(id)
    }
  }, [words.length, start, every])
  const anim = reduce ? fade : rise
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span key={words[i]} className="ghost rotator__word" initial={anim.initial} animate={anim.animate} exit={anim.exit}>
        {words[i]}
      </motion.span>
    </AnimatePresence>
  )
}

/** Big two-tone uppercase heading. Each line rises out of a mask. `rotate` turns the second line into a word cycle. */
export function Display({
  top,
  bottom,
  rotate,
  label,
  as = 'h2',
  size,
}: {
  top: ReactNode
  bottom?: ReactNode
  /** words for the second line, cycled in place; replaces `bottom` */
  rotate?: readonly string[]
  /** full text for screen readers and search when the visible heading animates */
  label?: string
  as?: 'h1' | 'h2' | 'h3'
  size?: 'md' | 'sm'
}) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  const line = (content: ReactNode, i: number, ghost = false) => (
    <span className="line" key={i} aria-hidden={label ? true : undefined}>
      <motion.span
        className={ghost ? 'ghost' : undefined}
        variants={{
          hidden: { y: '105%' },
          shown: { y: '0%', transition: { duration: 0.9, ease, delay: i * 0.08 } },
        }}
      >
        {content}
      </motion.span>
    </span>
  )
  // The heading, not each line, is watched for visibility: a line starts pushed out of its
  // overflow-hidden mask, and IntersectionObserver never reports a clipped-away target as visible.
  return (
    <Tag
      className={`display${size ? ` display--${size}` : ''}`}
      initial={reduce ? false : 'hidden'}
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
    >
      {label ? <span className="sr-only">{label}</span> : null}
      {line(top, 0)}
      {rotate?.length ? line(<Rotator words={rotate} />, 1) : bottom ? line(bottom, 1, true) : null}
    </Tag>
  )
}

/** Fade-and-rise on first scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'section' | 'li' | 'article'
}) {
  const reduce = useReducedMotion()
  const M = motion[as]
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </M>
  )
}

/** Route-level enter/exit. On phones, moving along the tab bar slides pages sideways (`dir` is -1, 0 or 1). */
export function Page({ children, dir = 0 }: { children: ReactNode; dir?: number }) {
  const reduce = useReducedMotion()
  const phone = useMediaQuery('(max-width: 960px)')
  const variants = {
    enter: (d: number) => (phone && d ? { opacity: 0, x: d * 48 } : { opacity: 0, y: 14 }),
    shown: { opacity: 1, x: 0, y: 0, transition: { duration: 0.55, ease } },
    leave: (d: number) => ({ opacity: 0, ...(phone && d ? { x: d * -48 } : { y: -8 }), transition: { duration: 0.2 } }),
  }
  return (
    <motion.div custom={dir} variants={variants} initial={reduce ? false : 'enter'} animate="shown" exit={reduce ? undefined : 'leave'}>
      {children}
    </motion.div>
  )
}
