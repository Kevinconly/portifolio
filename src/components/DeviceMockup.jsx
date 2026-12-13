/**
 * Renders an authentic neumorphic device or browser mockup framing a
 * structural UI schematic placeholder when actual screenshots are pending.
 */
export function DeviceMockup({ project, compact = false }) {
  const isMobile = project.mockupType === 'mobile';

  return (
    <div className="relative w-full">
      {isMobile ? (
        <MobileMockup project={project} compact={compact} />
      ) : (
        <BrowserMockup project={project} compact={compact} />
      )}
      <p className="mt-2.5 text-center font-mono text-[11px] tracking-wide text-[var(--text-muted)]">
        {project.mockupLabel}
      </p>
    </div>
  );
}

function MobileMockup({ project, compact }) {
  return (
    <div className="mx-auto w-full max-w-[260px]">
      <div className="neu-raised rounded-[2rem] p-3">
        <div className="neu-inset rounded-[1.5rem] p-3.5">
          {/* Device speaker / status bar */}
          <div className="mb-3 flex items-center justify-between px-1">
            <span className="font-mono text-[10px] text-[var(--text-muted)]">OFFLINE</span>
            <span className="h-1.5 w-12 rounded-full bg-[var(--text-muted)]/30" />
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          </div>

          {/* App header */}
          <div className="neu-raised-sm rounded-xl p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
              Flutter · Local First
            </p>
            <p className="mt-0.5 text-sm font-bold text-[var(--text-primary)]">
              {project.title}
            </p>
          </div>

          {/* Core module blocks */}
          <div className={`mt-3 grid gap-2 ${compact ? 'grid-cols-1' : 'grid-cols-1'}`}>
            <div className="neu-raised-sm rounded-xl p-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  Personal Reflection
                </span>
                <span className="h-1.5 w-8 rounded-full bg-[var(--accent)]/60" />
              </div>
              <div className="mt-2 space-y-1.5">
                <div className="h-1.5 w-4/5 rounded-full bg-[var(--text-muted)]/25" />
                <div className="h-1.5 w-3/5 rounded-full bg-[var(--text-muted)]/20" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="neu-raised-sm rounded-xl p-2.5">
                <span className="block text-[11px] font-semibold text-[var(--text-primary)]">
                  Mood Insights
                </span>
                <div className="mt-2 flex items-end gap-1">
                  <span className="h-3 w-2 rounded-sm bg-[var(--accent)]/40" />
                  <span className="h-5 w-2 rounded-sm bg-[var(--accent)]/70" />
                  <span className="h-4 w-2 rounded-sm bg-[var(--accent)]/55" />
                  <span className="h-6 w-2 rounded-sm bg-[var(--accent)]" />
                </div>
              </div>
              <div className="neu-raised-sm rounded-xl p-2.5">
                <span className="block text-[11px] font-semibold text-[var(--text-primary)]">
                  Backup
                </span>
                <span className="mt-1.5 block font-mono text-[10px] text-[var(--text-muted)]">
                  Export / Restore
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BrowserMockup({ project, compact }) {
  const isSafeRide = project.slug === 'saferide-kigali';

  return (
    <div className="neu-raised rounded-2xl p-2.5 sm:p-3">
      {/* Browser chrome */}
      <div className="mb-2.5 flex items-center gap-3 px-1.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-muted)]/35" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-muted)]/35" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]/70" />
        </div>
        <div className="neu-inset-sm flex-1 truncate rounded-lg px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
          {isSafeRide ? 'saferide-kigali · local-build' : 'nazarene-archive · local-build'}
        </div>
      </div>

      {/* Viewport schematic */}
      <div className="neu-inset rounded-xl p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--surface-border)] pb-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
              {isSafeRide ? 'Web · Backend API · SQL' : 'React · Tailwind · Express'}
            </p>
            <p className="text-sm font-bold text-[var(--text-primary)]">{project.title}</p>
          </div>
          <span className="neu-raised-sm rounded-lg px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)]">
            {isSafeRide ? 'Ride Workflow' : 'Archive Index'}
          </span>
        </div>

        <div className={`mt-3 grid gap-2.5 ${compact ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'}`}>
          {isSafeRide ? (
            <>
              <SchematicBlock title="Ride Dispatch" subtitle="Request & status routing" />
              <SchematicBlock title="API Layer" subtitle="Validation & endpoints" />
              {!compact && <SchematicBlock title="SQL Store" subtitle="Trips & relational records" />}
            </>
          ) : (
            <>
              <SchematicBlock title="Collection View" subtitle="React + Tailwind UI" />
              <SchematicBlock title="Record Lookup" subtitle="Categorized archive" />
              {!compact && <SchematicBlock title="Express API" subtitle="Node.js record service" />}
            </>
          )}
        </div>

        <div className="mt-3 neu-raised-sm rounded-xl p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              {isSafeRide ? 'Structured Ride & Database Module' : 'Structured Record Preservation View'}
            </span>
            <span className="font-mono text-[10px] text-[var(--accent)]">Schematic</span>
          </div>
          <div className="mt-2.5 space-y-1.5">
            <div className="h-2 w-full rounded-full bg-[var(--text-muted)]/18" />
            <div className="h-2 w-5/6 rounded-full bg-[var(--text-muted)]/14" />
            <div className="h-2 w-2/3 rounded-full bg-[var(--text-muted)]/12" />
          </div>
        </div>
      </div>
    </div>
  );
}

function SchematicBlock({ title, subtitle }) {
  return (
    <div className="neu-raised-sm rounded-xl p-2.5">
      <p className="text-xs font-semibold text-[var(--text-primary)]">{title}</p>
      <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{subtitle}</p>
    </div>
  );
}
