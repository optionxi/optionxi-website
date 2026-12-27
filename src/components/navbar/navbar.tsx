'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Menu,
  X,
  Github,
  ArrowRight,
  Sun,
  Moon,
  ChevronDown,
  ChartNoAxesCombined,
  GraduationCap,
  Factory,
  Users,
  ShoppingBag,
  BookOpen,
  Code2,
  ShieldCheck,
  FileText,
  Building2,
  type LucideIcon,
} from 'lucide-react'
import { useTheme } from 'next-themes'

const GITHUB_URL = 'https://github.com/optionxi/optionxi-website'
const LOGIN_URL = 'https://app.optionxi.com/login'

type NavItem = {
  name: string
  description?: string
  href: string
  icon: LucideIcon
}

const products: NavItem[] = [
  {
    name: 'Trading',
    description: 'Virtual trading and stock market analytics',
    href: '/products',
    icon: ChartNoAxesCombined,
  },
  {
    name: 'ERP Campus',
    description: 'Management for educational institutions',
    href: '/erp-campus',
    icon: GraduationCap,
  },
  {
    name: 'ERP Manufacturing',
    description: 'Streamline manufacturing operations',
    href: '/erp-manufacturing',
    icon: Factory,
  },
  {
    name: 'CRM',
    description: 'Manage customers and relationships',
    href: '/crm',
    icon: Users,
  },
  {
    name: 'Ecommerce',
    description: 'Build and manage online businesses',
    href: '/ecommerce',
    icon: ShoppingBag,
  },
]

const resources: NavItem[] = [
  {
    name: 'Blogs',
    description: 'Insights, updates and articles',
    href: '/blogs',
    icon: BookOpen,
  },
  {
    name: 'Tech Stack',
    description: 'Explore our technology',
    href: '/tech-stack',
    icon: Code2,
  },
]

const company: NavItem[] = [
  {
    name: 'Privacy Policy',
    href: '/privacy-policy',
    icon: ShieldCheck,
  },
  {
    name: 'Terms of Use',
    href: '/terms-of-use',
    icon: FileText,
  },
]

type MenuName = 'products' | 'resources' | 'company'

export default function Navbar() {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()

  const [isOpen, setIsOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState<MenuName | null>(null)
  const [mobileSection, setMobileSection] = useState<MenuName | null>('products')
  const [stars, setStars] = useState<number | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)

  const navRef = useRef<HTMLElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const pointerType = useRef('')

  // Theme hydration and GitHub stars
  useEffect(() => {
    setMounted(true)

    const controller = new AbortController()

    async function fetchStars() {
      try {
        const res = await fetch(GITHUB_URL.replace('github.com', 'api.github.com/repos'), {
          signal: controller.signal,
          next: { revalidate: 3600 },
        } as RequestInit)

        if (!res.ok) return

        const data = await res.json()
        setStars(data.stargazers_count ?? null)
      } catch (error) {
        if (error instanceof Error && error.name !== 'AbortError') {
          console.error('Error fetching GitHub stars:', error)
        }
      }
    }

    fetchStars()

    return () => controller.abort()
  }, [])

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        navRef.current &&
        !navRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveMenu(null)
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  // Clear close timer on unmount
  useEffect(() => () => clearTimeout(closeTimer.current), [])

  // Close menus when navigating
  useEffect(() => {
    setIsOpen(false)
    setActiveMenu(null)
  }, [pathname])

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  const openMenu = (menu: MenuName, e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    pointerType.current = 'mouse'
    clearTimeout(closeTimer.current)
    setActiveMenu(menu)
  }

  const scheduleClose = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setActiveMenu(null), 150)
  }

  const handleMenuClick = (menu: MenuName, e: React.MouseEvent) => {
    // Mouse click keeps it open; touch and keyboard toggle
    const isMouse = e.detail > 0 && pointerType.current === 'mouse'
    setActiveMenu((current) => (!isMouse && current === menu ? null : menu))
  }

  const toggleMobileSection = (menu: MenuName) => {
    setMobileSection((current) => current === menu ? null : menu)
  }

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const dropdownGroups = [
    { id: 'products' as const, label: 'Products' },
    { id: 'resources' as const, label: 'Resources' },
    { id: 'company' as const, label: 'Company' },
  ]

  const renderDropdownItems = (menu: MenuName) => {
    const items: NavItem[] =
      menu === 'products'
        ? products
        : menu === 'resources'
          ? resources
          : company

    return items.map((item) => {
      const Icon = item.icon

      return (
        <Link
          key={item.name}
          href={item.href}
          onClick={() => setActiveMenu(null)}
          className={`group/item flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-muted ${
            isActive(item.href) ? 'bg-muted' : ''
          }`}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-hover/item:bg-primary/10 group-hover/item:text-primary">
            <Icon size={19} strokeWidth={1.8} />
          </div>

          <div className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-foreground">
              {item.name}
            </span>

            {item.description && (
              <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                {item.description}
              </span>
            )}
          </div>

          <ArrowRight
            size={14}
            className="shrink-0 text-muted-foreground opacity-0 transition-all group-hover/item:translate-x-0.5 group-hover/item:opacity-100"
          />
        </Link>
      )
    })
  }

  return (
    <header
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 print:hidden ${
        scrolled
          ? 'border-border bg-background/90 shadow-sm'
          : 'border-transparent bg-background/70'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main navbar */}
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            aria-label="OptionXi home"
            className="group flex shrink-0 items-center gap-2.5"
          >
            <img
              src="/assets/images/logo_xi.png"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 rounded-lg object-contain transition-transform duration-300 group-hover:scale-105"
            />

            <span className="text-lg font-bold tracking-tight text-foreground">
              OptionXi
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {dropdownGroups.map((group) => {
              const isExpanded = activeMenu === group.id

              const items: NavItem[] =
                group.id === 'products'
                  ? products
                  : group.id === 'resources'
                    ? resources
                    : company

              const groupActive = items.some((item) => isActive(item.href))

              return (
                <div
                  key={group.id}
                  className="relative"
                  onPointerEnter={(e) => openMenu(group.id, e)}
                  onPointerLeave={scheduleClose}
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-haspopup="true"
                    onPointerDown={(e) => (pointerType.current = e.pointerType)}
                    onClick={(e) => handleMenuClick(group.id, e)}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                      isExpanded || groupActive
                        ? 'text-foreground'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {group.label}

                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Dropdown */}
                  {isExpanded && (
                    <div className="absolute left-0 top-full z-50 pt-2">
                      <div
                        className={`rounded-2xl border border-border bg-background p-2 shadow-xl animate-in fade-in slide-in-from-top-2 duration-150 ${
                          group.id === 'products'
                            ? 'w-[340px] xl:w-[390px]'
                            : 'w-[280px]'
                        }`}
                      >
                        {group.id === 'products' && (
                          <div className="px-3 pb-2 pt-2">
                            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                              Our Products
                            </p>
                          </div>
                        )}

                        {renderDropdownItems(group.id)}

                        {group.id === 'products' && (
                          <div className="mt-2 border-t border-border p-2">
                            <p className="px-1 text-xs text-muted-foreground">
                              Explore the OptionXi ecosystem.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">

            {/* Theme toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted
                  ? `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`
                  : 'Toggle theme'
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:bg-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              {mounted && theme === 'dark' ? (
                <Sun size={16} />
              ) : (
                <Moon size={16} />
              )}
            </button>

            {/* GitHub */}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository, ${stars ?? 'loading'} stars`}
              className="hidden items-center gap-2 rounded-full border border-border px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:bg-muted hover:text-foreground sm:inline-flex"
            >
              <Github size={15} />

              <span>
                {stars !== null ? stars.toLocaleString() : 'GitHub'}
              </span>
            </a>

            {/* Login */}
            <Link
              href={LOGIN_URL}
              className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline-flex"
            >
              Login
              <ArrowRight size={14} />
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => {
                setIsOpen((current) => !current)
                setActiveMenu(null)
              }}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary lg:hidden"
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-border bg-background transition-all duration-300 ease-in-out lg:hidden ${
          isOpen
            ? 'visible max-h-[calc(100dvh-4rem)] opacity-100'
            : 'invisible pointer-events-none max-h-0 border-transparent opacity-0'
        }`}
      >
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain px-4 pb-6 pt-3 sm:px-6">

          {/* Mobile groups */}
          {dropdownGroups.map((group) => {
            const isExpanded = mobileSection === group.id

            const items: NavItem[] =
              group.id === 'products'
                ? products
                : group.id === 'resources'
                  ? resources
                  : company

            return (
              <div key={group.id} className="border-b border-border last:border-0">

                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => toggleMobileSection(group.id)}
                  className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold text-foreground"
                >
                  {group.label}

                  <ChevronDown
                    size={17}
                    className={`text-muted-foreground transition-transform duration-200 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-200 ${
                    isExpanded
                      ? 'visible grid-rows-[1fr] pb-3 opacity-100'
                      : 'invisible grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-1">
                      {items.map((item) => {
                        const Icon = item.icon

                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            className={`flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-muted ${
                              isActive(item.href)
                                ? 'bg-muted text-primary'
                                : 'text-foreground'
                            }`}
                          >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                              <Icon size={17} />
                            </div>

                            <div className="min-w-0 flex-1">
                              <span className="block text-sm font-medium">
                                {item.name}
                              </span>

                              {item.description && (
                                <span className="mt-0.5 block text-xs text-muted-foreground">
                                  {item.description}
                                </span>
                              )}
                            </div>

                            <ArrowRight
                              size={14}
                              className="text-muted-foreground"
                            />
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}

          {/* Mobile bottom actions */}
          <div className="mt-5 space-y-3">

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-border px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <span className="flex items-center gap-2.5">
                <Github size={17} />
                GitHub Repository
              </span>

              <span className="text-xs text-muted-foreground">
                {stars !== null ? `${stars.toLocaleString()} stars` : 'View'}
              </span>
            </a>

            <Link
              href={LOGIN_URL}
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Login to OptionXi
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Mobile footer */}
          <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
            <span>© {new Date().getFullYear()} OptionXi</span>
            <span>Built for better technology.</span>
          </div>

        </div>
      </div>
    </header>
  )
}