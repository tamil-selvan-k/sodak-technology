'use client'

import { useState } from 'react'
import type { SiteSetting } from '@prisma/client'
import { useToast } from '@/components/ui/Toast'

interface SocialLinksData {
  linkedin?: string
  twitter?: string
  youtube?: string
  whatsapp?: string
}

interface StatsData {
  stacks?: number
  technologies?: number
  seats?: number
  questions?: number
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '8px 12px',
  fontSize: 13,
  border: '1px solid #DBEAFE',
  borderRadius: 6,
  outline: 'none',
  color: '#334155',
  background: '#EFF6FF',
  boxSizing: 'border-box',
}

const labelStyle: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 600,
  color: '#64748b',
  marginBottom: 6,
  display: 'block',
}

const sectionHeadStyle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 700,
  color: '#172554',
  marginBottom: 16,
  paddingBottom: 12,
  borderBottom: '1px solid #DBEAFE',
}

const cardStyle: React.CSSProperties = {
  background: '#EFF6FF',
  borderRadius: 12,
  border: '1px solid #DBEAFE',
  padding: 28,
  marginBottom: 20,
}

const btnGold = 'px-4 py-2 text-[13px] font-bold bg-[#2563EB] text-[#172554] rounded-[6px] hover:bg-[#b8902f] transition-colors cursor-pointer border-0 disabled:opacity-60 disabled:cursor-not-allowed'

export default function SettingsForm({ settings }: { settings: SiteSetting }) {
  const stats = (settings.stats ?? {}) as StatsData
  const socialLinks = (settings.socialLinks ?? {}) as SocialLinksData

  const [heroHeadline, setHeroHeadline] = useState(settings.heroHeadline ?? '')
  const [heroSubhead, setHeroSubhead] = useState(settings.heroSubhead ?? '')
  const [aboutImageUrl, setAboutImageUrl] = useState((settings as SiteSetting & { aboutImageUrl?: string | null }).aboutImageUrl ?? '')
  const rawAboutImages = (settings as SiteSetting & { aboutImages?: unknown }).aboutImages
  const safeAboutImages = Array.isArray(rawAboutImages) ? rawAboutImages : []
  const [aboutImages, setAboutImages] = useState<string[]>(
    Array.from({ length: 5 }, (_, i) => (typeof safeAboutImages[i] === 'string' ? safeAboutImages[i] : '') ?? '')
  )
  const [notificationEmail, setNotificationEmail] = useState(settings.notificationEmail ?? '')

  const [stacks, setStacks] = useState(String(stats.stacks ?? ''))
  const [technologies, setTechnologies] = useState(String(stats.technologies ?? ''))
  const [seats, setSeats] = useState(String(stats.seats ?? ''))
  const [questions, setQuestions] = useState(String(stats.questions ?? ''))

  const [linkedin, setLinkedin] = useState(socialLinks.linkedin ?? '')
  const [twitter, setTwitter] = useState(socialLinks.twitter ?? '')
  const [youtube, setYoutube] = useState(socialLinks.youtube ?? '')
  const [whatsapp, setWhatsapp] = useState(socialLinks.whatsapp ?? '')

  const [saving, setSaving] = useState(false)
  const { toast } = useToast()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = {
        heroHeadline: heroHeadline || undefined,
        heroSubhead: heroSubhead || undefined,
        aboutImageUrl: aboutImageUrl || undefined,
        aboutImages: aboutImages.some(u => u.trim()) ? aboutImages.map(u => u.trim()) : undefined,
        notificationEmail: notificationEmail || undefined,
        stats: {
          ...(stacks ? { stacks: Number(stacks) } : {}),
          ...(technologies ? { technologies: Number(technologies) } : {}),
          ...(seats ? { seats: Number(seats) } : {}),
          ...(questions ? { questions: Number(questions) } : {}),
        },
        socialLinks: {
          ...(linkedin ? { linkedin } : {}),
          ...(twitter ? { twitter } : {}),
          ...(youtube ? { youtube } : {}),
          ...(whatsapp ? { whatsapp } : {}),
        },
      }
      const res = await fetch('/api/v1/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error((body as { error?: { message?: string } }).error?.message ?? 'Failed to save')
      }
      toast.success('Settings saved!')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save settings.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Hero Section */}
      <div style={cardStyle}>
        <p style={sectionHeadStyle}>Hero Section</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <label style={labelStyle}>Headline</label>
            <input
              style={inputStyle}
              value={heroHeadline}
              onChange={e => setHeroHeadline(e.target.value)}
              placeholder="e.g. Campus Placement Training That Gets Results"
            />
          </div>
          <div>
            <label style={labelStyle}>Subheadline</label>
            <textarea
              style={{ ...inputStyle, height: 80, resize: 'vertical' }}
              value={heroSubhead}
              onChange={e => setHeroSubhead(e.target.value)}
              placeholder="Supporting text shown below the headline"
            />
          </div>
        </div>
      </div>

      {/* About Section */}
      <div style={cardStyle}>
        <p style={sectionHeadStyle}>About Page — Spotlight Carousel (5 images)</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {aboutImages.map((url, i) => (
            <div key={i}>
              <label style={labelStyle}>Image {i + 1} URL{i === 0 ? ' (required — shown first)' : ' (optional)'}</label>
              <input
                style={inputStyle}
                value={url}
                onChange={e => {
                  const next = [...aboutImages]
                  next[i] = e.target.value
                  setAboutImages(next)
                }}
                placeholder="https://… (paste URL from Media panel)"
              />
              {url && (
                <div style={{ marginTop: 8, borderRadius: 8, overflow: 'hidden', maxWidth: 200, border: '1px solid #DBEAFE' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={url} alt={`About carousel image ${i + 1}`} loading="lazy" style={{ width: '100%', height: 110, objectFit: 'cover', display: 'block' }} />
                </div>
              )}
            </div>
          ))}
          <p style={{ fontSize: 11, color: '#94a3b8', marginTop: 4 }}>Upload images via the Media panel, copy their URLs, and paste here. Images rotate automatically in the spotlight carousel on the About page.</p>
        </div>
        <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid #DBEAFE' }}>
          <label style={{ ...labelStyle, color: '#94a3b8' }}>Legacy single image URL (fallback)</label>
          <input
            style={{ ...inputStyle, opacity: 0.7 }}
            value={aboutImageUrl}
            onChange={e => setAboutImageUrl(e.target.value)}
            placeholder="https://… (used if carousel images are not set)"
          />
        </div>
      </div>

      {/* Stats */}
      <div style={cardStyle}>
        <p style={sectionHeadStyle}>Homepage Stats</p>
        <div className="admin-two-col" style={{ gap: 18 }}>
          {[
            { label: 'Stacks', value: stacks, set: setStacks },
            { label: 'Technologies', value: technologies, set: setTechnologies },
            { label: 'Seats Trained', value: seats, set: setSeats },
            { label: 'Questions in Bank', value: questions, set: setQuestions },
          ].map(f => (
            <div key={f.label}>
              <label style={labelStyle}>{f.label}</label>
              <input
                type="number"
                style={inputStyle}
                value={f.value}
                onChange={e => f.set(e.target.value)}
                placeholder="0"
                min={0}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Social Links */}
      <div style={cardStyle}>
        <p style={sectionHeadStyle}>Social Links</p>
        <div className="admin-two-col" style={{ gap: 18 }}>
          {[
            { label: 'LinkedIn URL', value: linkedin, set: setLinkedin, ph: 'https://linkedin.com/company/sodakedutech' },
            { label: 'Twitter / X URL', value: twitter, set: setTwitter, ph: 'https://twitter.com/sodakedutech' },
            { label: 'YouTube URL', value: youtube, set: setYoutube, ph: 'https://youtube.com/@sodakedutech' },
            { label: 'WhatsApp Number', value: whatsapp, set: setWhatsapp, ph: '+916381474648' },
          ].map(f => (
            <div key={f.label}>
              <label style={labelStyle}>{f.label}</label>
              <input
                style={inputStyle}
                value={f.value}
                onChange={e => f.set(e.target.value)}
                placeholder={f.ph}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Notification Email */}
      <div style={cardStyle}>
        <p style={sectionHeadStyle}>Notification Email</p>
        <div>
          <label style={labelStyle}>Receive admin notifications at this address</label>
          <input
            type="email"
            style={{ ...inputStyle, maxWidth: 360 }}
            value={notificationEmail}
            onChange={e => setNotificationEmail(e.target.value)}
            placeholder="admin@sodakedutech.in"
          />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="submit" className={btnGold} disabled={saving}>
          {saving ? 'Saving…' : 'Save Settings'}
        </button>
      </div>
    </form>
  )
}
