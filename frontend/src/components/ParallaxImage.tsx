import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

type Props = { src: string; alt: string; className?: string; imageClassName?: string }

export default function ParallaxImage({ src, alt, className = '', imageClassName = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [-85, 85])

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={reduceMotion ? undefined : { y }}
        className={`h-[115%] w-full object-cover ${imageClassName}`}
      />
    </div>
  )
}
