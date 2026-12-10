import { motion, useReducedMotion } from 'motion/react'

export default function WordReveal({ text, className = '', play }: { text: string; className?: string; play?: boolean }) {
  const reduceMotion = useReducedMotion()
  const words = text.split(/(\s+)/)

  return (
    <motion.span
      aria-label={text}
      className={className}
      initial="hidden"
      animate={play === undefined ? undefined : play ? 'visible' : 'hidden'}
      whileInView={play === undefined ? 'visible' : undefined}
      viewport={{ once: true, amount: 0.2 }}
      variants={{ visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.1 } } }}
    >
      {words.map((word, index) => word.trim() ? (
        <span key={index} className="inline-block overflow-hidden align-bottom pb-[0.08em]">
          <motion.span
            aria-hidden="true"
            className="inline-block"
            variants={{
              hidden: reduceMotion ? { y: 0 } : { y: '125%' },
              visible: { y: '0%', transition: { duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] } },
            }}
          >{word}</motion.span>
        </span>
      ) : <span key={index} aria-hidden="true">{word}</span>)}
    </motion.span>
  )
}
