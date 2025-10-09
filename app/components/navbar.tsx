import Link from "next/link";

export default function NavbarPage() {
  return (
    <div className="flex items-center justify-between">
        <div>
            <h1 className="text-2xl font-extrabold">PrintForge</h1>
        </div>
        <div>
            <ul className="flex gap-2">
                <li><Link href={'/'}>Home</Link></li>
                <li><Link href={'/3d-models'}>3D MODELS</Link></li>
                <li><Link href={'/about'}>About</Link></li>
            </ul>
        </div>
    </div>
  )
}
