"use client"
import Link from "next/link"
function Footer() {
  return (
    <footer className="">
      <div className="mx-auto max-w-7xl px-6 py-10">
        
        {/* Top section */}
        <div className="grid gap-8 md:grid-cols-4 sm:grid-cols-2">
          
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold">MusicLibrary</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Discover, manage, and enjoy music from anywhere.
            </p>
          </div>



          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold mb-3">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#">Features</Link></li>
              <li><Link href="#">Pricing</Link></li>
              <li><Link href="#">Releases</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#">About</Link></li>
              <li><Link href="#">Careers</Link></li>
              <li><Link href="#">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#">Privacy Policy</Link></li>
              <li><Link href="#">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t pt-6 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} MusicLibrary. All rights reserved.</p>

          <div className="flex gap-4">
            <Link href="#">Twitter</Link>
            <Link href="#">Instagram</Link>
            <Link href="#">YouTube</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
