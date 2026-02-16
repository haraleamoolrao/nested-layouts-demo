import Link from "next/link";

export default function Navbar(){
    return (
        <nav className="bg-blue-500 text-white">
            <div className="container mx-auto px-4 py-3">
              <ul className="flex gap-6">
                <li>
                  <Link href="/" className="hover:text-blue-200 transition">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="hover:text-blue-200 transition">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-blue-200 transition">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
    )
}