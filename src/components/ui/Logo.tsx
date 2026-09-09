import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
  showText?: boolean;
}

export default function Logo({ variant = "dark", className = "", showText = false }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link href="/" className={`inline-flex items-center gap-3 group ${className}`}>
      {/* Official CM Tour's & Travels Logo */}
      <div className="relative h-12 sm:h-14 w-auto flex items-center">
        <Image
          src={isLight ? "/images/logo-white.png" : "/images/logo.png"}
          alt="C.M Tour And Travels Logo"
          width={180}
          height={60}
          className="h-11 sm:h-13 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          priority
        />
      </div>

      {showText && (
        <div className="hidden sm:flex flex-col">
          <span className={`text-base font-black tracking-tight leading-tight ${isLight ? "text-white" : "text-[#0b1325]"}`}>
            CM TOUR&apos;S &amp; TRAVELS
          </span>
          <span className="text-[10px] font-bold text-[#dc2626] uppercase tracking-wider">
            Bangalore Transport
          </span>
        </div>
      )}
    </Link>
  );
}
