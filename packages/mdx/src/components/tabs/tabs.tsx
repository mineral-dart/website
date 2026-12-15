import * as React from 'react'
import { cn } from '@explainer/ui'
import { tabBox, tabList, tabPanel, tabTrigger } from './tab-styles'

interface TabsProps {
  items: string[]
  children: React.ReactNode
  className?: string
}

interface TabProps {
  label: string
  children: React.ReactNode
}

export function Tabs({ items, children, className }: TabsProps) {
  const [activeTab, setActiveTab] = React.useState(0)
  const containerRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!containerRef.current) return

    const codeBlocks = containerRef.current.querySelectorAll('.code-block')
    if (codeBlocks.length > 0) {
      codeBlocks.forEach((el, index) => {
        ;(el as HTMLElement).style.display = index === activeTab ? 'block' : 'none'
      })
    } else {
      const preElements = containerRef.current.querySelectorAll('pre')
      preElements.forEach((el, index) => {
        ;(el as HTMLElement).style.display = index === activeTab ? 'block' : 'none'
      })
    }
  }, [activeTab])

  return (
    <div className={cn(tabBox, className)}>
      <div className={tabList} role="tablist">
        {items.map((item, index) => (
          <button
            key={item}
            role="tab"
            type="button"
            aria-selected={activeTab === index}
            className={tabTrigger(activeTab === index)}
            onClick={() => setActiveTab(index)}
          >
            {item}
          </button>
        ))}
      </div>
      <div ref={containerRef} className={tabPanel}>
        {children}
      </div>
    </div>
  )
}

export function Tab({ children }: TabProps) {
  return <>{children}</>
}
