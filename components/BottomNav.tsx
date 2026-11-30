import type { ReactNode } from 'react'
import type { Screen } from '../types'
import { IconHome, IconList, IconTrophy, IconUser } from './Icons'

interface Props {
  active: Screen
  onChange: (layar: Screen) => void
}

const ITEMS: { id: Screen; label: string; icon: ReactNode }[] = [
  { id: 'beranda', label: 'Beranda', icon: <IconHome /> },
  { id: 'latihan', label: 'Latihan', icon: <IconList /> },
  { id: 'peringkat', label: 'Peringkat', icon: <IconTrophy /> },
  { id: 'profil', label: 'Profil', icon: <IconUser /> },
]

export default function BottomNav({ active, onChange }: Props) {
  return (
    <nav className="nav">
      {ITEMS.map((it) => (
        <button key={it.id} className={active === it.id ? 'on' : ''} onClick={() => onChange(it.id)}>
          {it.icon}
          {it.label}
        </button>
      ))}
    </nav>
  )
}
