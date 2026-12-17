import { useMemo, useState, type ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Blocks,
  Box,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Cpu,
  Database,
  Layers,
  LayoutGrid,
  Leaf,
  Network,
  Plug,
  Search,
  Terminal,
} from 'lucide-react'
import { BrandLogo } from './components/BrandLogo'
import {
  ALL_TOPICS,
  TECH_TRACKS,
  type TechTopic,
  type TechTrackId,
} from './data/technologies'

type RailSelection = 'overview' | TechTrackId

const RAIL_ICONS: Record<RailSelection, ReactNode> = {
  overview: <LayoutGrid size={20} />,
  java: <Code2 size={20} />,
  react: <Blocks size={20} />,
  mysql: <Database size={20} />,
  jdbc: <Plug size={20} />,
  hibernate: <Layers size={20} />,
  springboot: <Leaf size={20} />,
  microservices: <Box size={20} />,
  'system-design': <Network size={20} />,
}

const RAIL_LABELS: Record<RailSelection, string> = {
  overview: 'Technology',
  java: 'Java',
  react: 'React',
  mysql: 'MySQL',
  jdbc: 'JDBC',
  hibernate: 'Hibernate',
  springboot: 'Spring Boot',
  microservices: 'Microservices',
  'system-design': 'System Design',
}

export function App() {
  const [activeRail, setActiveRail] = useState<RailSelection>('overview')
  const [drawerOpen, setDrawerOpen] = useState(true)
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null)
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {
      java: true,
      react: true,
      mysql: true,
      jdbc: true,
      springboot: true,
    }
    const javaTrack = TECH_TRACKS.find((t) => t.id === 'java')
    for (let i = 2; i <= 12; i++) {
      const match = javaTrack?.topics.find((t) => t.group.startsWith(`Level ${i}:`))
      if (match) initial[`java:${match.group}`] = true
    }
    const reactTrack = TECH_TRACKS.find((t) => t.id === 'react')
    for (let i = 2; i <= 10; i++) {
      const match = reactTrack?.topics.find((t) => t.group.startsWith(`Phase ${i}:`))
      if (match) initial[`react:${match.group}`] = true
    }
    const mysqlTrack = TECH_TRACKS.find((t) => t.id === 'mysql')
    for (let i = 2; i <= 12; i++) {
      const match = mysqlTrack?.topics.find((t) => t.group.startsWith(`Phase ${i}:`))
      if (match) initial[`mysql:${match.group}`] = true
    }
    const jdbcTrack = TECH_TRACKS.find((t) => t.id === 'jdbc')
    for (let i = 2; i <= 12; i++) {
      const match = jdbcTrack?.topics.find((t) => t.group.startsWith(`Phase ${i}:`))
      if (match) initial[`jdbc:${match.group}`] = true
    }
    const springbootTrack = TECH_TRACKS.find((t) => t.id === 'springboot')
    for (let i = 2; i <= 14; i++) {
      const match = springbootTrack?.topics.find((t) => t.group.startsWith(`Phase ${i}:`))
      if (match) initial[`springboot:${match.group}`] = true
    }
    return initial
  })
  const [search, setSearch] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const activeTrack = useMemo(
    () => (activeRail === 'overview' ? null : TECH_TRACKS.find((t) => t.id === activeRail) ?? null),
    [activeRail],
  )

  const activeTopic: TechTopic | null = useMemo(
    () => (activeTopicId ? ALL_TOPICS.find((t) => t.id === activeTopicId) ?? null : null),
    [activeTopicId],
  )

  const activeTopicIndex = activeTopic ? ALL_TOPICS.findIndex((t) => t.id === activeTopic.id) : -1

  const displayedTopics = useMemo(() => {
    const base = activeTrack ? activeTrack.topics : ALL_TOPICS
    const q = search.trim().toLowerCase()
    if (!q) return base
    return base.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.tools.some((tool) => tool.toLowerCase().includes(q)),
    )
  }, [activeTrack, search])

  const drawerGroups = useMemo(() => {
    if (!activeTrack) return []
    const map = new Map<string, TechTopic[]>()
    for (const topic of activeTrack.topics) {
      const list = map.get(topic.group) ?? []
      list.push(topic)
      map.set(topic.group, list)
    }
    return Array.from(map.entries())
  }, [activeTrack])

  function handleRailHoverOrClick(id: RailSelection, isClick: boolean) {
    setActiveRail(id)
    setDrawerOpen(true)
    if (isClick) {
      setActiveTopicId(null)
    }
  }

  function toggleGroup(groupKey: string) {
    setCollapsedGroups((prev) => ({ ...prev, [groupKey]: !prev[groupKey] }))
  }

  async function handleCopyCode(topic: TechTopic) {
    try {
      await navigator.clipboard.writeText(topic.codeExample)
      setCopiedId(topic.id)
      setTimeout(() => setCopiedId((prev) => (prev === topic.id ? null : prev)), 1800)
    } catch {
      // Ignore clipboard errors
    }
  }

  return (
    <div className="ga-shell">
      <header className="ga-topbar">
        <div className="ga-topbar-left">
          <a
            href="#technology"
            className="ga-brand"
            onClick={(e) => {
              e.preventDefault()
              setActiveRail('overview')
              setActiveTopicId(null)
              setDrawerOpen(true)
            }}
          >
            <BrandLogo />
            <div>
              <div className="ga-brand-title">SS TECH PORTAL</div>
              <div className="ga-brand-sub">Java &amp; Full Stack Reference</div>
            </div>
          </a>
        </div>

        <div className="ag-search-box">
          <Search size={15} color="rgba(255,255,255,0.65)" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setActiveTopicId(null)
            }}
            placeholder="Search Java, React, MySQL, Spring..."
          />
        </div>
      </header>

      <div className="ga-body">
        {/* Left Icon Rail (expands on hover to show names; click opens subsections) */}
        <div className="ga-rail-wrap">
          <aside className="ga-rail" aria-label="Technology Rail">
            <div className="ga-rail-items">
              {(['overview', ...TECH_TRACKS.map((t) => t.id)] as RailSelection[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-label={RAIL_LABELS[id]}
                  className={`ga-rail-btn ${activeRail === id ? 'active' : ''}`}
                  onClick={() => handleRailHoverOrClick(id, true)}
                >
                  {RAIL_ICONS[id]}
                  <span className="ga-rail-label">{RAIL_LABELS[id]}</span>
                </button>
              ))}
            </div>
          </aside>
        </div>

        {/* Secondary Drawer */}
        {drawerOpen ? (
          <aside className="ga-drawer" aria-label="Technology Subsections">
            <div className="ga-drawer-header">{RAIL_LABELS[activeRail]}</div>

            <nav className="ga-drawer-nav">
              <button
                type="button"
                className={`ga-drawer-link ${activeTopicId === null ? 'active' : ''}`}
                onClick={() => setActiveTopicId(null)}
              >
                <span>Overview</span>
              </button>

              {activeRail === 'overview'
                ? TECH_TRACKS.map((track) => {
                    const isOpen = !collapsedGroups[track.id]
                    return (
                      <div key={track.id}>
                        <button
                          type="button"
                          className="ga-drawer-link"
                          onClick={() => toggleGroup(track.id)}
                        >
                          <span>{track.name}</span>
                          {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                        </button>
                        {isOpen && (
                          <div className="ga-drawer-sub">
                            {track.topics.map((topic) => (
                              <button
                                key={topic.id}
                                type="button"
                                className={`ga-drawer-link ${activeTopicId === topic.id ? 'active' : ''}`}
                                style={{ fontSize: '0.82rem', padding: '0.42rem 0.65rem' }}
                                onClick={() => setActiveTopicId(topic.id)}
                              >
                                <span>{topic.shortLabel}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  })
                : drawerGroups.map(([groupName, topics]) => {
                    const key = `${activeRail}:${groupName}`
                    const isOpen = !collapsedGroups[key]
                    return (
                      <div key={key}>
                        <button
                          type="button"
                          className="ga-drawer-link"
                          onClick={() => toggleGroup(key)}
                        >
                          <span>{groupName}</span>
                          {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                        </button>
                        {isOpen && (
                          <div className="ga-drawer-sub">
                            {topics.map((topic) => (
                              <button
                                key={topic.id}
                                type="button"
                                className={`ga-drawer-link ${activeTopicId === topic.id ? 'active' : ''}`}
                                style={{ fontSize: '0.82rem', padding: '0.42rem 0.65rem' }}
                                onClick={() => setActiveTopicId(topic.id)}
                              >
                                <span>{topic.shortLabel}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  })}
            </nav>

            <div className="ga-drawer-footer">
              <button
                type="button"
                className="ga-collapse-circle"
                onClick={() => setDrawerOpen(false)}
                aria-label="Collapse drawer"
                title="Collapse sidebar"
              >
                <ChevronLeft size={16} />
              </button>
            </div>
          </aside>
        ) : (
          <button
            type="button"
            className="ga-expand-tab"
            onClick={() => setDrawerOpen(true)}
            aria-label="Expand drawer"
            title="Expand sidebar"
          >
            <ChevronRight size={16} />
          </button>
        )}

        {/* Main Content Area */}
        <main className="ag-main">
          {activeTopic ? (
            <>
              <div className="ag-page-header">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem', flexWrap: 'wrap' }}>
                    <span className="ag-muted" style={{ margin: 0 }}>
                      {RAIL_LABELS[activeTopic.trackId]} / {activeTopic.group} /
                    </span>
                    <span className="ag-badge">{RAIL_LABELS[activeTopic.trackId]}</span>
                    <span className="ag-chip">{activeTopic.level}</span>
                  </div>
                  <h1>{activeTopic.title}</h1>
                </div>

                <button
                  type="button"
                  className="ag-btn ag-btn-ghost"
                  onClick={() => setActiveTopicId(null)}
                >
                  <ArrowLeft size={16} />
                  <span>Back to Overview</span>
                </button>
              </div>

              <section className="ag-card">
                <div className="ag-card-header">
                  <h2>Definition &amp; Concept</h2>
                </div>
                <div className="ag-def-box">{activeTopic.definition}</div>

                <div style={{ marginTop: '1rem' }}>
                  <strong style={{ fontSize: '0.9rem', color: 'var(--ag-primary)' }}>Key Points</strong>
                  <ul style={{ margin: '0.45rem 0 0 1.2rem', padding: 0, fontSize: '0.9rem', lineHeight: 1.65 }}>
                    {activeTopic.keyPoints.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </section>

              <section className="ag-card">
                <div className="ag-card-header" style={{ marginBottom: '0.4rem' }}>
                  <h2>Code Example</h2>
                  <div className="ag-chip-row">
                    {activeTopic.tools.map((tool) => (
                      <span key={tool} className="ag-chip">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="ag-code-wrap">
                  <div className="ag-code-header">
                    <span>{activeTopic.codeTitle}</span>
                    <button
                      type="button"
                      className="ag-btn ag-btn-ghost"
                      style={{
                        padding: '0.25rem 0.6rem',
                        fontSize: '0.78rem',
                        background: 'rgba(255,255,255,0.08)',
                        color: '#ffffff',
                        borderColor: 'rgba(255,255,255,0.18)',
                      }}
                      onClick={() => void handleCopyCode(activeTopic)}
                    >
                      {copiedId === activeTopic.id ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedId === activeTopic.id ? 'Copied' : 'Copy Code'}</span>
                    </button>
                  </div>
                  <pre className="ag-code-pre">
                    <code>{activeTopic.codeExample}</code>
                  </pre>
                </div>

                <div
                  style={{
                    marginTop: '0.85rem',
                    padding: '0.7rem 0.9rem',
                    borderRadius: 8,
                    background: '#f5f7f6',
                    border: '1px solid var(--ag-border)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    fontSize: '0.86rem',
                  }}
                >
                  <Terminal size={16} color="#286454" />
                  <div>
                    <strong>Output / Result:</strong> <code>{activeTopic.codeOutput}</code>
                  </div>
                </div>
              </section>

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="ag-btn ag-btn-ghost"
                  disabled={activeTopicIndex <= 0}
                  onClick={() => {
                    if (activeTopicIndex > 0) {
                      const prev = ALL_TOPICS[activeTopicIndex - 1]
                      setActiveRail(prev.trackId)
                      setActiveTopicId(prev.id)
                    }
                  }}
                >
                  <ArrowLeft size={16} />
                  <span>Previous Topic</span>
                </button>
                <button
                  type="button"
                  className="ag-btn ag-btn-primary"
                  disabled={activeTopicIndex < 0 || activeTopicIndex >= ALL_TOPICS.length - 1}
                  onClick={() => {
                    if (activeTopicIndex < ALL_TOPICS.length - 1) {
                      const next = ALL_TOPICS[activeTopicIndex + 1]
                      setActiveRail(next.trackId)
                      setActiveTopicId(next.id)
                    }
                  }}
                >
                  <span>Next Topic</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="ag-kpi-grid">
                <div className="ag-kpi-card">
                  <div>
                    <div className="ag-kpi-label">Technologies</div>
                    <div className="ag-kpi-value">{TECH_TRACKS.length} Stacks</div>
                  </div>
                  <div className="ag-kpi-icon">
                    <Cpu size={19} />
                  </div>
                </div>
                <div className="ag-kpi-card">
                  <div>
                    <div className="ag-kpi-label">Topics with Examples</div>
                    <div className="ag-kpi-value">{ALL_TOPICS.length} Topics</div>
                  </div>
                  <div className="ag-kpi-icon">
                    <Code2 size={19} />
                  </div>
                </div>
                <div className="ag-kpi-card">
                  <div>
                    <div className="ag-kpi-label">Active Track</div>
                    <div className="ag-kpi-value">{RAIL_LABELS[activeRail]}</div>
                  </div>
                  <div className="ag-kpi-icon">
                    <Layers size={19} />
                  </div>
                </div>
              </div>

              <div className="ag-page-header">
                <div>
                  <h1>{activeTrack ? `${activeTrack.name} Technology` : 'All Technologies'}</h1>
                  <p className="ag-muted">
                    {activeTrack
                      ? activeTrack.tagline
                      : 'Hover or click any technology icon in the left rail to open its subsections, definitions, and code examples.'}
                  </p>
                </div>
              </div>

              <section className="ag-card">
                {displayedTopics.length === 0 ? (
                  <p className="ag-muted" style={{ textAlign: 'center', padding: '2rem 0' }}>
                    No topics match your search.
                  </p>
                ) : (
                  <div className="ag-tech-grid">
                    {displayedTopics.map((topic) => (
                      <article key={topic.id} className="ag-tech-card">
                        <div className="ag-tech-card-top">
                          <h3 className="ag-tech-title">{topic.title}</h3>
                          <span className="ag-badge">{RAIL_LABELS[topic.trackId]}</span>
                        </div>

                        <p className="ag-tech-desc">{topic.summary}</p>

                        <div className="ag-chip-row">
                          {topic.tools.map((tool) => (
                            <span key={tool} className="ag-chip">
                              {tool}
                            </span>
                          ))}
                        </div>

                        <div
                          style={{
                            marginTop: 'auto',
                            paddingTop: '0.65rem',
                            borderTop: '1px solid var(--ag-border)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '0.5rem',
                          }}
                        >
                          <span className="ag-muted" style={{ margin: 0, fontSize: '0.8rem' }}>
                            {topic.level}
                          </span>
                          <button
                            type="button"
                            className="ag-btn ag-btn-primary"
                            style={{ padding: '0.35rem 0.75rem', fontSize: '0.82rem' }}
                            onClick={() => {
                              setActiveRail(topic.trackId)
                              setActiveTopicId(topic.id)
                            }}
                          >
                            Definition &amp; Example
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
