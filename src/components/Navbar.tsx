import React from 'react'

interface NavbarProps {
  categories: string[]
  selected: string
  onSelect: (category: string) => void
}

const Navbar: React.FC<NavbarProps> = ({ categories, selected, onSelect }) => {
  return (
    <nav className='flex justify-center gap-3 p-4'>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-5 py-2 rounded-xl font-medium transition-colors duration-200 ${
            selected === cat
              ? 'bg-white text-[#4B2E18] shadow'
              : 'bg-[#4B2E18] text-white hover:bg-white hover:text-[#4B2E18]'
          }`}
        >
          {cat}
        </button>
      ))}
    </nav>
  )
}

export default Navbar
