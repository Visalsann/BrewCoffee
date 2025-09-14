import { Link } from 'react-router-dom'

const Header = ({ onMenuClick, onAboutClick }) => {
  return (
    <header className='w-full h-[120px] flex bg-black'>
      <div className="header flex items-center justify-between w-[80%] mx-auto h-[100%]">
        <img 
          className='w-[90px] h-[90px] rounded-full' 
          src="https://images-platform.99static.com/hx63znXlD4oTtOIHP-heJqhSp3k=/0x0:960x960/500x500/top/smart/99designs-contests-attachments/82/82279/attachment_82279868" 
          alt="logo" 
        />
        <div className="menu flex gap-[20px]">
          <Link className='text-gray-300 text-lg font-bold hover:text-white' to="/">Home</Link>
          <button
            className='text-gray-300 text-lg font-bold hover:text-white'
            onClick={onMenuClick}
          >
            Menu
          </button>
          <button
            className='text-gray-300 text-lg font-bold hover:text-white'
            onClick={onAboutClick}
          >
            About
          </button>
          <Link className='text-gray-300 text-lg font-bold hover:text-white' to="/contact">Contact</Link>
{/* 🔽 Location with dropdown */}
          <div className="relative group">
            <span className='text-gray-300 text-lg font-bold hover:text-white cursor-pointer'>
              Location
            </span>

            {/* Dropdown */}
            <div className="absolute hidden group-hover:block bg-[#2e2e2e] text-white rounded-lg shadow-lg p-4 w-60 top-full mt-2 right-0 z-50">
              <h2 className="font-semibold text-white mb-2">Contact</h2>
              <p className="text-gray-400">📍 Phnom Penh, Cambodia</p>
              <p className="text-gray-400">📞 +855 10 84 90 94</p>
              <p className="text-gray-400">✉️ info@brewcoffee.com</p>
            </div>
          </div>        </div>
      </div>
    </header>
  )
}

export default Header
