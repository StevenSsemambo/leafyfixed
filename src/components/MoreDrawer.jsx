import { useEffect, useRef } from 'react'
import {
  X, Settings, Bell, Search, Users, BookMarked,
  Star, Shield, LogOut, Moon, Sun, HelpCircle, Keyboard
} from 'lucide-react'
import { useStore } from '../lib/store'
import Avatar from './Avatar'
import { signOut, setOnlineStatus } from '../lib/supabase'

export default function MoreDrawer({
  open,
  onClose,
  onOpenSettings,
  onOpenSearch,
  onOpenNotifs,
  onOpenShortcuts,
  unreadNotifs
}) {
  const { user, profile, theme, setTheme } = useStore()
  const drawerRef = useRef(null)

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  const handleSignOut = async () => {
    if (user) await setOnlineStatus(user.id, 'offline')
    await signOut()
    onClose()
  }

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
  }

  const menuItems = [
    {
      icon: <Search size={20} />,
      label: 'Search',
      action: () => { onOpenSearch(); onClose() }
    },
    {
      icon: <Bell size={20} />,
      label: 'Notifications',
      badge: unreadNotifs > 0 ? unreadNotifs : null,
      action: () => { onOpenNotifs(); onClose() }
    },
    {
      icon: <Settings size={20} />,
      label: 'Settings',
      action: () => { onOpenSettings(); onClose() }
    },
    {
      icon: <Keyboard size={20} />,
      label: 'Keyboard Shortcuts',
      action: () => { onOpenShortcuts(); onClose() }
    },
    {
      icon: theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />,
      label: theme === 'dark' ? 'Light Mode' : 'Dark Mode',
      action: toggleTheme
    },
  ]

  if (!open) return null

  return (
    <>
      {/* Backdrop */}
      <div
        style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.55)',
          backdropFilter: 'blur(4px)',
          zIndex: 200,
          animation: 'fadeIn 0.18s ease'
        }}
        onClick={onClose}
      />
      {/* Drawer */}
      <div
        ref={drawerRef}
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'var(--bg-card)',
          borderTop: '1px solid var(--border-default)',
          borderRadius: '24px 24px 0 0',
          zIndex: 201,
          animation: 'slideUp 0.22s cubic-bezier(0.34,1.2,0.64,1)',
          maxHeight: '88vh',
          overflowY: 'auto',
          paddingBottom: 'calc(env(safe-area-inset-bottom) + 80px)'
        }}
      >
        {/* Handle */}
        <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 4px' }}>
          <div style={{ width: 40, height: 4, borderRadius: 999, background: 'var(--border-strong)' }} />
        </div>

        {/* Header close */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 18px 14px' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: 'var(--text-primary)' }}>
            More
          </span>
          <button
            onClick={onClose}
            style={{ background: 'var(--bg-hover)', border: 'none', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-muted)' }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Profile Card */}
        <div style={{
          margin: '0 14px 16px',
          background: 'var(--bg-raised)',
          border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-xl)',
          padding: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: 14
        }}>
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <Avatar profile={profile} size="lg" showStatus />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {profile?.display_name || profile?.username || 'You'}
            </div>
            <div style={{ fontSize: 12, color: 'var(--accent)', marginTop: 1 }}>
              @{profile?.username}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {profile?.status || 'Hey, I\'m using Leafy!'}
            </div>
          </div>
          <button
            onClick={() => { onOpenSettings(); onClose() }}
            style={{ background: 'var(--accent-glow)', border: '1px solid var(--border-accent)', borderRadius: 'var(--radius-md)', padding: '6px 12px', color: 'var(--accent)', fontSize: 12, fontWeight: 600, cursor: 'pointer', flexShrink: 0, fontFamily: 'var(--font-body)' }}
          >
            Edit
          </button>
        </div>

        {/* Menu Items */}
        <div style={{ padding: '0 14px' }}>
          {menuItems.map((item, i) => (
            <button
              key={i}
              onClick={item.action}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '13px 14px',
                background: 'transparent',
                border: 'none',
                borderBottom: i < menuItems.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                cursor: 'pointer',
                textAlign: 'left',
                borderRadius: i === 0 ? 'var(--radius-md) var(--radius-md) 0 0' : i === menuItems.length - 1 ? '0 0 var(--radius-md) var(--radius-md)' : 0,
                transition: 'background var(--t)',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <span style={{ color: 'var(--accent)', display: 'flex', flexShrink: 0 }}>{item.icon}</span>
              <span style={{ flex: 1, fontSize: 14.5, color: 'var(--text-primary)', fontWeight: 500 }}>{item.label}</span>
              {item.badge && (
                <span style={{
                  background: '#ef4444', color: '#fff', fontSize: 11, fontWeight: 700,
                  borderRadius: 999, padding: '1px 7px', minWidth: 20, textAlign: 'center'
                }}>
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Sign Out */}
        <div style={{ padding: '14px 14px 0' }}>
          <button
            onClick={handleSignOut}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '13px 14px',
              background: 'rgba(239,68,68,0.05)',
              border: '1px solid rgba(239,68,68,0.15)',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              textAlign: 'left',
              color: '#ef4444',
              transition: 'background var(--t)',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.05)'}
          >
            <LogOut size={20} />
            <span style={{ fontSize: 14.5, fontWeight: 500 }}>Sign Out</span>
          </button>
        </div>
      </div>
    </>
  )
}
