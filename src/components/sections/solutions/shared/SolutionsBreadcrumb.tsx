import { Link } from 'react-router-dom';

type Crumb = {
  label: string;
  to: string;
};

type SolutionsBreadcrumbProps = {
  current: string;
  parents?: Crumb[];
};

export function SolutionsBreadcrumb({ current, parents = [] }: SolutionsBreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-text-muted"
    >
      <Link to="/solutions" className="transition-colors hover:text-white">
        Solutions
      </Link>
      {parents.map((parent) => (
        <span key={parent.to} className="contents">
          <span aria-hidden>/</span>
          <Link to={parent.to} className="transition-colors hover:text-white">
            {parent.label}
          </Link>
        </span>
      ))}
      <span aria-hidden>/</span>
      <span className="text-white/75">{current}</span>
    </nav>
  );
}
