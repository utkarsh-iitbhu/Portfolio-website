'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Input } from '@nextui-org/input';
import ProjectCard from './projectCard';
import {
  capabilities,
  CapabilityKey,
  notableIds,
  projectCapabilities,
  projects,
  ProjectCategory,
  ProjectItem,
} from '@/constants/data';

type TypeKey = 'all' | ProjectCategory;
type SortKey = 'curated' | 'newest' | 'oldest';

const SECTIONS: { key: ProjectCategory; heading: string; blurb: string }[] = [
  {
    key: 'client',
    heading: 'Client and freelance work',
    blurb: 'Products I designed and built end to end for clients, from AI platforms to data migrations.',
  },
  {
    key: 'project',
    heading: 'Projects, research and talks',
    blurb: 'Agents, fine-tuning, RAG, MLOps, research and talks, starting with the projects on my resume.',
  },
  {
    key: 'foundation',
    heading: 'Foundations',
    blurb: 'Where it started: the models, pipelines and hackathon builds from 2021 onward.',
  },
];

const TYPES: { key: TypeKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'client', label: 'Client work' },
  { key: 'project', label: 'Projects, research and talks' },
  { key: 'foundation', label: 'Foundations' },
];

const SORTS: { key: SortKey; label: string }[] = [
  { key: 'curated', label: 'Curated' },
  { key: 'newest', label: 'Newest' },
  { key: 'oldest', label: 'Oldest' },
];

const FOUNDATION_PREVIEW = 9;
const RESUME_COUNT = 5;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Month index for the first or last date in a period such as "Aug 2024 – Oct 2024".
const dateKey = (period: string, which: 'start' | 'end') => {
  const found = Array.from(period.matchAll(/(?:([A-Z][a-z]{2}) )?(\d{4})/g));
  if (!found.length) return 0;
  const m = which === 'end' ? found[found.length - 1] : found[0];
  const month = m[1] ? MONTHS.indexOf(m[1]) : which === 'end' ? 11 : 0;
  return Number(m[2]) * 12 + month;
};

const resumeRank = (p: ProjectItem) => {
  const i = notableIds.slice(0, RESUME_COUNT).indexOf(p.id);
  return i === -1 ? RESUME_COUNT : i;
};

const order = projects.map((p) => p.id);

const sortItems = (items: ProjectItem[], section: ProjectCategory, sort: SortKey) => {
  const idx = (p: ProjectItem) => order.indexOf(p.id);
  return [...items].sort((a, b) => {
    if (sort === 'newest') return dateKey(b.period, 'end') - dateKey(a.period, 'end') || idx(a) - idx(b);
    if (sort === 'oldest') return dateKey(a.period, 'start') - dateKey(b.period, 'start') || idx(a) - idx(b);
    if (section === 'client') return idx(a) - idx(b);
    return resumeRank(a) - resumeRank(b) || dateKey(b.period, 'end') - dateKey(a.period, 'end') || idx(a) - idx(b);
  });
};

const Pill = ({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    aria-pressed={active}
    onClick={onClick}
    className={`rounded-full px-3 py-1 text-sm border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 ${
      active
        ? 'bg-foreground text-background border-foreground'
        : 'border-neutral-300 dark:border-neutral-700 hover:border-neutral-500'
    }`}
  >
    {children}
  </button>
);

const ProjectsBrowser = () => {
  const [q, setQ] = useState('');
  const [type, setType] = useState<TypeKey>('all');
  const [cap, setCap] = useState<CapabilityKey | ''>('');
  const [sort, setSort] = useState<SortKey>('curated');
  const [showAllFoundations, setShowAllFoundations] = useState(false);
  const loaded = useRef(false);

  // Read filters from the URL once, so filtered views can be shared as links.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get('type');
    const c = params.get('cap');
    const s = params.get('sort');
    if (params.get('q')) setQ(params.get('q') as string);
    if (t && TYPES.some((x) => x.key === t)) setType(t as TypeKey);
    if (c && capabilities.some((x) => x.key === c)) setCap(c as CapabilityKey);
    if (s && SORTS.some((x) => x.key === s)) setSort(s as SortKey);
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (type !== 'all') params.set('type', type);
    if (cap) params.set('cap', cap);
    if (sort !== 'curated') params.set('sort', sort);
    const qs = params.toString();
    // Keep Next.js's own history state, or Back/Forward stops restoring the page.
    window.history.replaceState(window.history.state, '', qs ? `?${qs}` : window.location.pathname);
  }, [q, type, cap, sort]);

  // A link to plain /projects (navbar, home button) means "show everything": reset
  // the filters so the view matches the address bar.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a');
      if (link && link.getAttribute('href') === '/projects') {
        setQ('');
        setType('all');
        setCap('');
        setSort('curated');
        setShowAllFoundations(false);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const capsById = useMemo(
    () => new Map(projects.map((p) => [p.id, projectCapabilities(p)])),
    []
  );

  const needle = q.trim().toLowerCase();
  const filtered = projects.filter((p) => {
    if (type !== 'all' && p.category !== type) return false;
    if (cap && !capsById.get(p.id)?.includes(cap)) return false;
    if (!needle) return true;
    return `${p.title} ${p.description} ${p.stack.join(' ')} ${p.period}`.toLowerCase().includes(needle);
  });

  const narrowing = Boolean(needle || cap);
  const isDefault = !needle && type === 'all' && !cap && sort === 'curated';
  const clear = () => {
    setQ('');
    setType('all');
    setCap('');
    setSort('curated');
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-neutral-300 dark:border-neutral-800 p-4 sm:p-5">
        <Input
          aria-label="Search projects"
          placeholder="Search by name, technology or year, for example LangChain, YOLO or 2024"
          value={q}
          onValueChange={setQ}
          isClearable
          onClear={() => setQ('')}
          variant="bordered"
          radius="lg"
        />
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by type">
            <span className="text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400 w-20">Type</span>
            {TYPES.map((t) => (
              <Pill key={t.key} active={type === t.key} onClick={() => setType(t.key)}>
                {t.label}
              </Pill>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by capability">
            <span className="text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400 w-20">Capability</span>
            <Pill active={cap === ''} onClick={() => setCap('')}>
              Any
            </Pill>
            {capabilities.map((c) => (
              <Pill key={c.key} active={cap === c.key} onClick={() => setCap(cap === c.key ? '' : c.key)}>
                {c.label}
              </Pill>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Sort order">
            <span className="text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400 w-20">Sort</span>
            {SORTS.map((s) => (
              <Pill key={s.key} active={sort === s.key} onClick={() => setSort(s.key)}>
                {s.label}
              </Pill>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 text-sm text-neutral-600 dark:text-neutral-400">
          <p aria-live="polite">
            Showing {filtered.length} of {projects.length} projects
          </p>
          {!isDefault && (
            <button type="button" onClick={clear} className="underline underline-offset-4 hover:text-foreground">
              Clear filters
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-700 p-10 text-center flex flex-col items-center gap-3">
          <p className="font-semibold">No projects match these filters.</p>
          <button type="button" onClick={clear} className="underline underline-offset-4">
            Clear filters
          </button>
        </div>
      )}

      {SECTIONS.map((s) => {
        const items = sortItems(filtered.filter((p) => p.category === s.key), s.key, sort);
        if (!items.length) return null;
        const collapsible = s.key === 'foundation' && !narrowing && !showAllFoundations && items.length > FOUNDATION_PREVIEW;
        const shown = collapsible ? items.slice(0, FOUNDATION_PREVIEW) : items;
        return (
          <section key={s.key} className="flex flex-col gap-4 pt-6" aria-labelledby={`section-${s.key}`}>
            <div>
              <h2 id={`section-${s.key}`} className="text-xl lg:text-2xl font-semibold">
                {s.heading} <span className="text-neutral-500 dark:text-neutral-400 text-lg font-normal">({items.length})</span>
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">{s.blurb}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
              {shown.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
            {collapsible && (
              <button
                type="button"
                onClick={() => setShowAllFoundations(true)}
                className="self-center rounded-xl border border-neutral-300 dark:border-neutral-700 hover:border-neutral-500 px-5 py-2 text-sm"
              >
                Show all {items.length} foundations
              </button>
            )}
          </section>
        );
      })}
    </div>
  );
};

export default ProjectsBrowser;
