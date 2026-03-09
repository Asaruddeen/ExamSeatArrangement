import { useEffect } from 'react'
import collegeBg from '../assets/college-bg.jpg'
import collegeLogo from '../assets/college-logo.jpg'

const Home = ({ darkMode }) => {
  useEffect(() => {
    document.title = 'Exam Seating Arrangement'
  }, [])

  return (
    <div className={`pt-16 min-h-screen ${darkMode ? 'dark' : ''}`}>
      {/* Background Image Section with Logo */}
      <div 
        className="relative min-h-screen flex flex-col items-center justify-start bg-cover bg-center"
        style={{ backgroundImage: `url(${collegeBg})` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        {/* Logo Container - Centered at top */}
        <div className="relative z-10 mt-8 mb-4">
          <img 
            src={collegeLogo} 
            alt="College Logo"
            className="h-24 w-auto object-contain" 
          />
        </div>

        {/* College Information */}
        <div className="relative z-10 text-center text-white p-6 max-w-4xl mx-auto mt-4">
          <h1 className="text-4xl font-bold mb-4">Pachaiyappa's College</h1>
          <p className="text-xl mb-6">Poonamallee High Rd, Shenoy Nagar, Chetpet, Chennai, Tamil Nadu 600030</p>
          <p className="text-lg">Welcome! Check your exam seating arrangement details.</p>
        </div>
      </div>
    </div>
  )
}

export default Home
