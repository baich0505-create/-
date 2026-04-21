import { cn } from "@/lib/cn";

export function Blob({
  className,
  fill = "#FFC107",
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      className={cn("h-auto w-full", className)}
      viewBox="0 0 720 540"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M504.7 68.5c71.7 44.7 146.7 110.1 153.2 187.2 6.6 77.1-55.3 165.9-133.6 227.6-78.3 61.8-173.1 96.6-260.2 79.6-87-17-166.1-85.8-196.9-166.1-30.9-80.3-13.6-172.1 35.1-240C151 88 221.9 43.6 301.7 27c79.8-16.6 168.5-5.4 203 41.5Z"
        fill={fill}
      />
    </svg>
  );
}

