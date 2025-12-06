import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

interface NavItem {
  name: string
  path: string
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false)

  const navItems: NavItem[] = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/60 backdrop-blur-md z-50 shadow-sm dark:bg-gray-900/90">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16"> 
          {/* Logo - ml-2 for mobile, sm:ml-2 for responsive control */}
          <Link to="/" className="flex items-center space-x-2 ml-2 sm:ml-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">N</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              NovaStack
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-300 dark:text-gray-300 dark:hover:text-primary-400"
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="border rounded-full hover:bg-primary-50 hover:text-primary-700 py-1.5 px-4"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 mr-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-fade-in border-t border-gray-200 dark:border-gray-700 mt-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="block py-2.5 text-gray-700 hover:text-primary-600 font-medium dark:text-gray-300 dark:hover:text-primary-400 ml-2"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="btn-primary inline-block mt-3 py-2 px-4 ml-2" // Added ml-2 for mobile button
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar