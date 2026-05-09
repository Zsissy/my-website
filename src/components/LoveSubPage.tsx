import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

interface Props {
  title: string
  icon: string
  children: React.ReactNode
}

export default function LoveSubPage({ title, icon, children }: Props) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <Link
          to="/love"
          className="inline-flex items-center gap-1 text-rose-dark text-sm no-underline hover:underline"
        >
          ← 返回恋爱记录
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold mb-8 text-center">
          <span className="text-gradient">
            {icon} {title}
          </span>
        </h1>

        {children}
      </motion.div>
    </div>
  )
}
