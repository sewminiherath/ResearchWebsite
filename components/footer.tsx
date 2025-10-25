import Link from "next/link"
import { Github, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Research Project</h3>
            <p className="text-sm opacity-90">Faculty of Computing, SLIIT</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/domain" className="hover:underline">
                  Domain
                </Link>
              </li>
              <li>
                <Link href="/milestones" className="hover:underline">
                  Milestones
                </Link>
              </li>
              <li>
                <Link href="/documents" className="hover:underline">
                  Documents
                </Link>
              </li>
              <li>
                <Link href="/presentations" className="hover:underline">
                  Presentations
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:cdap@sliit.lk" className="hover:underline">
                  cdap@sliit.lk
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Faculty of Computing, SLIIT</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm opacity-90">© 2025 SLIIT | Research Project Team</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:opacity-80 transition-opacity">
              <Github size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
