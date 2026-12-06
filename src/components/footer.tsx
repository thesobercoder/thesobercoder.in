import { cn } from "@/lib/client";
import Link from "next/link";

export interface FooterProps {
  className?: string;
}

export const Footer = ({ className }: FooterProps) => {
  return (
    <footer
      className={cn(
        "flex flex-col items-center gap-2 w-full mb-8 text-xs",
        className,
      )}
    >
      <span>{new Date().getFullYear()} All rights reserved.</span>
      <Link
        href="/privacy"
        className="text-muted-foreground hover:text-primary transition-colors"
      >
        Privacy
      </Link>
    </footer>
  );
};
