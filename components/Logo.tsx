import Image from "next/image";
import Link from "next/link";
export default function Logo({ h = 40 }: { h?: number }) {
  return (<Link href="/" aria-label="CashMatcher home" className="inline-flex items-center">
    <Image src="/logo.png" alt="CashMatcher" width={Math.round(h * 1.7)} height={h} priority style={{ height: h, width: "auto" }} /></Link>);
}
