'use client'

import { useActiveSection } from '@/hooks/use-active-section'
import {
  LiquidNavbar,
  NimbusIcons,
  type LiquidNavItem,
} from '@/components/ui/liquid-glass-navbar'

const navItems: LiquidNavItem[] = [
  { label: 'Home', href: '#top', id: 'top', icon: NimbusIcons.home, fx: 'glow' },
  { label: 'About', href: '#about', id: 'about', icon: NimbusIcons.user, fx: 'wave' },
  { label: 'Skills', href: '#skills', id: 'skills', icon: NimbusIcons.cpu, fx: 'spin' },
  { label: 'Projects', href: '#projects', id: 'projects', icon: NimbusIcons.folder, fx: 'drop' },
  { label: 'Experience', href: '#experience', id: 'experience', icon: NimbusIcons.briefcase, fx: 'glow' },
  { label: 'Contact', href: '#contact', id: 'contact', icon: NimbusIcons.mail, fx: 'ripple' },
]

const sectionIds = ['top', 'about', 'skills', 'projects', 'experience', 'contact']

export function Navbar() {
  const active = useActiveSection(sectionIds, 'top')

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (id === 'top') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <LiquidNavbar
      items={navItems}
      activeId={active}
      onSelect={handleNav}
      brandHref="#top"
      resumeHref="/Kishore_S_Resume.pdf"
    />
  )
}
