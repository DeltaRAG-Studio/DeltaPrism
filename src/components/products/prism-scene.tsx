import { motion } from 'motion/react'
import { FileText, Globe, Rss } from 'lucide-react'

export function PrismScene({ step, zh }: { step: number; zh: boolean }) {
  const labels = zh ? ['编辑草稿', '发布页面', '订阅更新'] : ['Draft', 'Website', 'RSS feed']
  return (
    <div className="dp-pages">
      {[FileText, Globe, Rss].map((Icon, index) => {
        const offset = (index - step + 3) % 3
        return (
          <motion.div key={index} className="dp-sheet"
            initial={{ opacity: 0, y: 60 }}
            animate={{ x: ['0%', '34%', '-34%'][offset], y: offset ? '7%' : '-3%',
              rotate: [0, 13, -13][offset], scale: offset ? .88 : 1, opacity: offset ? .75 : 1 }}
            style={{ zIndex: 3 - offset }} transition={{ type: 'spring', stiffness: 110, damping: 18 }}>
            <div className="flex items-center gap-2 font-medium"><Icon size={18}/>{labels[index]}</div>
            {index === 2 ? [0,1,2].map(n => (
              <div key={n} className="flex items-center gap-3">
                <i className="dp-thumb" /><div className="flex-1"><i/><i/></div>
              </div>
            )) : <>
              <div className="dp-page-art" />
              <div>{[0,1,2,3].map(n => (
                <motion.i key={n} initial={{ scaleX: 0 }} animate={{ scaleX: step === index ? 1 : .65 }}
                  transition={{ delay: n * .1 + .2 }} />
              ))}</div>
            </>}
          </motion.div>
        )
      })}
    </div>
  )
}
