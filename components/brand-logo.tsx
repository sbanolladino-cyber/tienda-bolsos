import Link from "next/link";
type BrandLogoProps={className?:string;label?:string};
export default function BrandLogo({className="brand-logo",label="SOLVIBEL"}:BrandLogoProps){
 return <Link href="/" className={className} aria-label={label}><img className="brand-logo-image" src="/solvibel-logo.webp" alt={label} /></Link>;
}
