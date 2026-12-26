import React, { useState, useCallback, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Github, ExternalLink, Apple, Play, Lock, X, ChevronLeft, ChevronRight } from 'lucide-react';
import Seo from '../components/Seo';
import Breadcrumbs from '../components/Breadcrumbs';
import ProjectGrid from '../components/ProjectGrid';
import Flow from '../components/Flow';
import { h2Class, FactsTable, ResultTable, Bullets, Diagram, Details, TagList } from '../components/DetailBlocks';
import MoreProjects from '../components/MoreProjects';
import ProjectModal from '../components/ProjectModal';
import GithubActivity from '../components/GithubActivity';
import NotFound from './NotFound';
import { projects, featuredProjects, getProject } from '../data/projects';
import { PERSON_ID, SITE_NAME, absoluteUrl, imageUrl, breadcrumbSchema } from '../data/site';

const linkClass = 'flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold transition duration-300';

const shortName = (title) => title.split(' - ')[0];

// "<Project> by Navyansh Kothari", plus the project type when it still fits in ~60 characters.
const projectTitle = (project) => {
    const base = `${shortName(project.title)} by ${SITE_NAME}`;
    const k = project.kind;
    const kind = /^[a-z][a-z]/.test(k) ? k.charAt(0).toUpperCase() + k.slice(1) : k; // keeps "iOS"
    if (shortName(project.title).toLowerCase() === k.toLowerCase()) return base;
    return `${base} | ${kind}`.length <= 60 ? `${base} | ${kind}` : base;
};

// Descriptions carry the owner's name so name searches match every project page.
// Adds the author's name to a description only while it stays within ~160 characters,
// so Google shows the whole thing (the name is in the title anyway).
const MAX_DESC = 160;
const withName = (text, name) => {
    const options = [
        text.startsWith(`${name} `) ? `${name}, by ${SITE_NAME},${text.slice(name.length)}` : null,
        `${text} A project by ${SITE_NAME}.`,
        `${text} By ${SITE_NAME}.`,
    ];
    return options.find((o) => o && o.length <= MAX_DESC) || text;
};

const projectSchema = (project, path) => {
    const base = {
        '@type': project.type,
        name: project.title,
        description: project.metaDescription,
        image: imageUrl(project.img),
        mainEntityOfPage: absoluteUrl(path),
        author: { '@id': PERSON_ID },
        keywords: project.tags?.join(', '),
    };
    const { site, github, ios, android } = project.links;

    if (['MobileApplication', 'WebApplication', 'SoftwareApplication'].includes(project.type)) {
        return {
            ...base,
            url: site,
            operatingSystem: project.platforms?.join(', '),
            downloadUrl: ios || android,
        };
    }
    if (project.type === 'SoftwareSourceCode') {
        return { ...base, codeRepository: github, url: github };
    }
    return { ...base, url: site };
};

export function ProjectsIndexPage() {
    const [open, setOpen] = useState(null);
    const close = useCallback(() => setOpen(null), []);
    const crumbs = [{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects' }];
    const description =
        'Projects by Navyansh Kothari: DialSonic AI receptionist, GeoScout IQ, CCTV IQ face-ID attendance, an OCR benchmark, Masker PII redaction, VedicFlow and more.';

    const schema = [
        {
            '@type': 'CollectionPage',
            name: 'Projects',
            description,
            url: absoluteUrl('/projects'),
            about: { '@id': PERSON_ID },
            mainEntity: {
                '@type': 'ItemList',
                itemListElement: projects.map((p, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    url: absoluteUrl(`/projects/${p.slug}`),
                    name: p.title,
                })),
            },
        },
        breadcrumbSchema(crumbs),
    ];

    return (
        <div className="pt-20 md:pt-24 max-w-[1100px] mx-auto px-4 md:px-6 pb-8">
            <Seo title={`${SITE_NAME} – Projects | AI, ML & App Portfolio`} description={description} path="/projects" schema={schema} />
            <Breadcrumbs items={crumbs} />
            <h1 className="text-3xl md:text-5xl font-bold text-yellow-500 mb-8">Projects</h1>

            <GithubActivity compact />

            <ProjectGrid projects={featuredProjects} onOpen={setOpen} headingLevel="h2" />

            <MoreProjects onOpen={setOpen} />

            <ProjectModal project={open} onClose={close} />
        </div>
    );
}

// Full-screen view of one gallery image: click outside or Esc to close, arrow keys to move.
function Lightbox({ items, index, onClose, onMove }) {
    useEffect(() => {
        if (index === null) return undefined;
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') onMove(1);
            if (e.key === 'ArrowLeft') onMove(-1);
        };
        const y = window.scrollY;
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => {
            document.documentElement.style.overflow = '';
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKey);
            window.scrollTo(0, y);
        };
    }, [index, onClose, onMove]);

    if (index === null) return null;
    const [src, caption] = items[index];
    const navBtn = 'absolute top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-black/60 text-white rounded-full hover:bg-black/80 transition-colors';
    return (
        <div className="fixed inset-0 z-[1001] bg-black/85 flex flex-col items-center justify-center p-3 md:p-8" onClick={onClose} role="dialog" aria-modal="true" aria-label={caption}>
            <img src={src} alt={caption} className="max-w-full max-h-[82vh] object-contain rounded-lg border border-gray-700 shadow-2xl" onClick={(e) => e.stopPropagation()} />
            <p className="mt-3 text-sm md:text-base text-gray-300 text-center">{caption} <span className="text-gray-500">· {index + 1} / {items.length}</span></p>
            <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-black/60 text-white rounded-full hover:bg-black/80 transition-colors"><X size={22} /></button>
            {items.length > 1 && (
                <>
                    <button onClick={(e) => { e.stopPropagation(); onMove(-1); }} aria-label="Previous image" className={`${navBtn} left-3 md:left-6`}><ChevronLeft size={24} /></button>
                    <button onClick={(e) => { e.stopPropagation(); onMove(1); }} aria-label="Next image" className={`${navBtn} right-3 md:right-6`}><ChevronRight size={24} /></button>
                </>
            )}
        </div>
    );
}

export function ProjectPage() {
    const { slug } = useParams();
    const project = getProject(slug);
    const [zoom, setZoom] = useState(null);
    const closeZoom = useCallback(() => setZoom(null), []);
    const count = project?.gallery?.length || 0;
    const moveZoom = useCallback((d) => setZoom((i) => (i === null ? i : (i + d + count) % count)), [count]);
    if (!project) return <NotFound />;

    const path = `/projects/${project.slug}`;
    const crumbs = [
        { name: 'Home', path: '/' },
        { name: 'Projects', path: '/projects' },
        { name: shortName(project.title), path },
    ];
    const { site, github, ios, android } = project.links;
    const hasLinks = site || github || ios || android;

    // Default table for smaller projects that have no hand-written facts.
    const facts = [
        ['In short', project.summary],
        ...(project.facts || [
            ['Type', project.kind.charAt(0).toUpperCase() + project.kind.slice(1)],
            ...(project.platforms ? [['Platforms', project.platforms.join(', ')]] : []),
            ...(project.stack.length ? [['Built with', project.stack.join(', ')]] : []),
        ]),
        ...(project.demo && site ? [['Live demo', (
            <a key="demo" href={site} target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300 underline underline-offset-2 break-all">
                {site.replace(/^https?:\/\//, '').replace(/\/$/, '')}
            </a>
        )]] : []),
        ...(project.repoName ? [['Code', `${project.repoName} (private repository)`]] : []),
    ];


    return (
        <article className="pt-20 md:pt-24 max-w-[860px] mx-auto px-4 md:px-6 pb-8">
            <Seo
                title={projectTitle(project)}
                description={withName(project.metaDescription, shortName(project.title))}
                path={path}
                image={imageUrl(project.img)}
                keywords={project.tags}
                schema={[projectSchema(project, path), breadcrumbSchema(crumbs)]}
            />
            <Breadcrumbs items={crumbs} />

            <h1 className="text-2xl md:text-4xl font-bold text-yellow-500 leading-tight">
                {project.titleBreak && project.title.includes(' - ') ? (
                    <>
                        {shortName(project.title)}
                        <span className="block mt-1 text-xl md:text-3xl text-yellow-500/90">{project.title.split(' - ').slice(1).join(' - ')}</span>
                    </>
                ) : project.title}
            </h1>

            {/* When the thumbnail is the diagram, it is shown under Architecture instead. */}
            {!project.thumbIsDiagram && (
                <img
                    src={project.img}
                    alt={`${shortName(project.title)} preview`}
                    className={`mt-5 w-full aspect-video object-cover rounded-xl border border-gray-700${project.imgDim ? ' opacity-[0.94]' : ''}`}
                />
            )}

            <h2 className={h2Class}>At a glance</h2>
            <FactsTable rows={facts} />

            {project.about && (
                <>
                    <h2 className={h2Class}>About this project</h2>
                    <div className="space-y-4 text-gray-300 text-base md:text-lg leading-relaxed">
                        {project.about.map((para) => <p key={para.slice(0, 40)}>{para}</p>)}
                    </div>
                </>
            )}

            {project.flow && (
                <>
                    <h2 className={h2Class}>Flow</h2>
                    <Flow steps={project.flow} />
                </>
            )}

            {project.highlights && (
                <>
                    <h2 className={h2Class}>Key points</h2>
                    <Bullets items={project.highlights} />
                </>
            )}

            {project.tables && (
                <>
                    <h2 className={h2Class}>Results</h2>
                    {project.tables.map((table) => <ResultTable key={table.title} table={table} />)}
                </>
            )}

            {project.gallery && (
                <>
                    <h2 className={h2Class}>Screenshots</h2>
                    <div className="grid gap-5 md:grid-cols-2">
                        {project.gallery.map(([src, caption], i) => (
                            <figure key={caption}>
                                <button type="button" onClick={() => setZoom(i)} aria-label={`Enlarge: ${caption}`} className="block w-full cursor-zoom-in">
                                    <img
                                        src={src}
                                        alt={caption}
                                        loading="lazy"
                                        className={`w-full rounded-xl border border-gray-700 hover:border-yellow-500/60 transition-colors${project.imgDim ? ' opacity-[0.94]' : ''}`}
                                    />
                                </button>
                                <figcaption className="mt-2 text-sm text-gray-400">{caption}</figcaption>
                            </figure>
                        ))}
                    </div>
                    <Lightbox items={project.gallery} index={zoom} onClose={closeZoom} onMove={moveZoom} />
                </>
            )}

            {project.diagram && (
                <>
                    <h2 className={h2Class}>Architecture</h2>
                    <Diagram src={project.diagram} alt={`${shortName(project.title)} architecture diagram`} />
                </>
            )}

            {project.details && <Details items={project.details} />}

            {project.tags && <TagList tags={project.tags} />}

            {project.isPrivate && (
                <p className="mt-6 flex items-center gap-2 text-sm text-gray-400">
                    <Lock size={14} className="flex-shrink-0" /> The code for this project is private{hasLinks ? '.' : ', so there is no public link.'}
                </p>
            )}

            {hasLinks && (
                <div className="mt-6 flex flex-wrap gap-3">
                    {site && (
                        <a href={site} target="_blank" rel="noopener noreferrer" className={`${linkClass} bg-yellow-600 text-white hover:bg-yellow-700`}>
                            <ExternalLink size={18} /> {project.siteLabel || (project.type === 'CreativeWork' ? 'View' : 'Live demo')}
                        </a>
                    )}
                    {ios && (
                        <a href={ios} target="_blank" rel="noopener noreferrer" className={`${linkClass} bg-slate-700 text-gray-200 hover:bg-slate-600`}>
                            <Apple size={18} /> App Store
                        </a>
                    )}
                    {android && (
                        <a href={android} target="_blank" rel="noopener noreferrer" className={`${linkClass} bg-slate-700 text-gray-200 hover:bg-slate-600`}>
                            <Play size={18} /> Google Play
                        </a>
                    )}
                    {github && (
                        <a href={github} target="_blank" rel="noopener noreferrer" className={`${linkClass} bg-slate-700 text-gray-200 hover:bg-slate-600`}>
                            <Github size={18} /> GitHub
                        </a>
                    )}
                </div>
            )}
        </article>
    );
}
