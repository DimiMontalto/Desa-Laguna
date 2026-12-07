import { IMG } from "@/lib/images";

// Le fichier source contient la signature « Premium Island Opportunity » sous
// le nom : on ne garde que la marque (icône + DESA + LAGUNA) en coupant le bas.
const CROP_RATIO = "635 / 882";

export default function BrandLogo({ className = "", alt = "Desa Laguna" }) {
  return (
    <span
      className={`block shrink-0 overflow-hidden ${className}`}
      style={{ aspectRatio: CROP_RATIO }}
    >
      <img src={IMG.logo} alt={alt} className="block h-auto w-full" />
    </span>
  );
}