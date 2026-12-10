import { IMG } from "@/lib/images";

// The compact crop ends below the wordmark, before the tagline in the source image.
export default function BrandLogo({ className = "", alt = "Desa Laguna", compact = false }) {
  return (
    <span
      className={`block shrink-0 overflow-hidden ${className}`}
      style={{ aspectRatio: compact ? "635 / 800" : "635 / 882" }}
    >
      <img src={IMG.logo} alt={alt} className="block h-auto w-full" />
    </span>
  );
}