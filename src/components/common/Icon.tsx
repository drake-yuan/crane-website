import type { SVGProps } from 'react';

export type IconName =
  | 'menu'
  | 'close'
  | 'arrow-up-right'
  | 'task'
  | 'handoff'
  | 'trace'
  | 'evidence'
  | 'target'
  | 'nodes'
  | 'terminal'
  | 'check'
  | 'shield'
  | 'layers'
  | 'branch'
  | 'retry'
  | 'globe';

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  size?: number;
  strokeWidth?: number;
};

/**
 * One stroke system for the whole site: 24×24 grid, 1.6 stroke, no fills.
 * Icons are decorative by default; the surrounding text carries the meaning.
 */
export function Icon({ name, size = 20, strokeWidth = 1.6, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}

const paths: Record<IconName, React.ReactNode> = {
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </>
  ),
  'arrow-up-right': (
    <>
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  task: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  handoff: (
    <>
      <path d="M4 8h11l-2.5-2.5" />
      <path d="M4 8l2.5 2.5" />
      <path d="M20 16H9l2.5-2.5" />
      <path d="M20 16l-2.5 2.5" />
    </>
  ),
  trace: (
    <>
      <path d="M5 4v7a3 3 0 003 3h8a3 3 0 013 3v3" />
      <circle cx="5" cy="4" r="1.6" />
      <circle cx="19" cy="20" r="1.6" />
      <circle cx="12" cy="14" r="1.4" />
    </>
  ),
  evidence: (
    <>
      <path d="M12 3l7 3v5.2c0 4.2-2.8 7.6-7 9.8-4.2-2.2-7-5.6-7-9.8V6l7-3z" />
      <path d="M9 12l2.2 2.2L15.5 10" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 4.5V8" />
      <path d="M12 16v3.5" />
      <path d="M4.5 12H8" />
      <path d="M16 12h3.5" />
    </>
  ),
  nodes: (
    <>
      <circle cx="6" cy="7" r="2.2" />
      <circle cx="18" cy="8" r="2.2" />
      <circle cx="12" cy="17" r="2.2" />
      <path d="M8.1 8.1l2.4 6.2" />
      <path d="M15.9 8.6l-2.3 5.8" />
      <path d="M8.2 7.2h7.5" />
    </>
  ),
  terminal: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
      <path d="M7.5 10l2.5 2.5-2.5 2.5" />
      <path d="M13 15h4" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  shield: (
    <>
      <path d="M12 3.5l7 2.6v5c0 4-2.8 7.2-7 9.4-4.2-2.2-7-5.4-7-9.4v-5l7-2.6z" />
      <path d="M9.5 12l1.8 1.8 3.4-3.6" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3.5l8 4.2-8 4.2-8-4.2 8-4.2z" />
      <path d="M4 12.4l8 4.2 8-4.2" />
      <path d="M4 16.6l8 4.2 8-4.2" />
    </>
  ),
  branch: (
    <>
      <circle cx="7" cy="5.5" r="2" />
      <circle cx="7" cy="18.5" r="2" />
      <circle cx="17" cy="9" r="2" />
      <path d="M7 7.5v9" />
      <path d="M15 9H10a3 3 0 00-3 3" />
    </>
  ),
  retry: (
    <>
      <path d="M4.5 12a7.5 7.5 0 101.9-4.9" />
      <path d="M4 4.5V9h4.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M4.5 12h15" />
      <path d="M12 4c2.2 2.3 3.4 5 3.4 8s-1.2 5.7-3.4 8c-2.2-2.3-3.4-5-3.4-8s1.2-5.7 3.4-8z" />
    </>
  ),
};
