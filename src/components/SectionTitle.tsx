import type { ReactNode } from 'react'

export function SectionTitle({ index, label, children }: { index: string, label: string, children: ReactNode }) {
  return <h2 className="section-title">
    <span className="eyebrow section-label">{index}<i />{label}</span>
    {children}
  </h2>
}
