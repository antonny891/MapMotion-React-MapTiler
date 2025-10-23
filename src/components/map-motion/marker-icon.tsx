import type { SVGProps } from 'react';

export function MarkerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M12 2L2.5 21.5 12 17l9.5 4.5z" />
    </svg>
  );
}
