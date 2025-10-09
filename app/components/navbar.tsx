"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavbarPage() {
  const pathName = usePathname();
  console.log(pathName)
  return (
    <div className="flex items-center justify-between">
        <div>
            <h1 className="text-2xl font-extrabold">PrintForge</h1>
        </div>
        <div>
            <ul className="flex gap-2">
                <li><Link href={'/'} className={pathName === '/' ? "is-active" : ""}>Home</Link></li>
                <li><Link href={'/3d-models'} className={pathName === '/3d-models' ? "is-active" : ""}>3D MODELS</Link></li>
                <li><Link href={'/about'} className={pathName === '/about' ? "is-active" : ""}>About</Link></li>
            </ul>
        </div>
    </div>
  )
}
