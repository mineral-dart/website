'use client'

import { cn } from '@explainer/ui'
import { Icon } from '@iconify/react'
import { type PropsWithChildren, useEffect, useRef, useState } from 'react'
import { languageIcons, terminalCommands } from '../../language-icons'
import { tabBox, tabList, tabPanel, tabTrigger } from '../tabs/tab-styles'

interface Tab {
  label: string
  language: string
  icon: string
}

function getIcon(label?: string, language?: string): string {
  const l = label?.toLowerCase()
  const lang = language?.toLowerCase()
  return (l && languageIcons[l]) || (lang && languageIcons[lang]) || 'mdi:code-tags'
}

interface CodeGroupProps {
  titles?: string[]
  className?: string
}

export function CodeGroup({ titles, children, className }: PropsWithChildren<CodeGroupProps>) {
  const [activeTab, setActiveTab] = useState(0)
  const [tabs, setTabs] = useState<Tab[]>([])
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const preElements = containerRef.current.querySelectorAll('pre')
    const newTabs: Tab[] = []

    preElements.forEach((el, index) => {
      const label =
        el.getAttribute('data-label') ||
        el.getAttribute('data-language') ||
        `Tab ${index + 1}`
      const language = el.getAttribute('data-language') || 'text'

      let icon = getIcon(label, language)

      if (['bash', 'sh', 'shell'].includes(language.toLowerCase())) {
        const text = el.textContent?.trim() || ''
        const match = text.replace(/^\$\s*/, '').match(/^(\w+)/)
        if (match) {
          const cmd = match[1].toLowerCase()
          if (terminalCommands.includes(cmd) && languageIcons[cmd]) {
            icon = languageIcons[cmd]
          }
        }
      }

      newTabs.push({ label, language, icon })
    })

    setTabs(newTabs)
  }, [children])

  useEffect(() => {
    if (!containerRef.current) return

    // Hide/show .code-block wrappers (from pre.astro with label) or raw pre elements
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
  }, [activeTab, tabs])

  return (
    <div className={cn(tabBox, className)}>
      {tabs.length > 0 && (
        <div className={tabList} role="tablist">
          {tabs.map((tab, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={activeTab === i}
              onClick={() => setActiveTab(i)}
              className={tabTrigger(activeTab === i)}
            >
              <Icon icon={tab.icon} width={14} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      )}
      <div ref={containerRef} className={tabPanel}>
        {children}
      </div>
    </div>
  )
}
