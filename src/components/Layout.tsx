import { Outlet, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-primary-blue text-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link to="/" className="text-2xl font-playfair font-bold">
            MBTI测试
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="hover:text-secondary-teal transition-colors">首页</Link>
            <Link to="/test" className="hover:text-secondary-teal transition-colors">开始测试</Link>
            <Link to="/about" className="hover:text-secondary-teal transition-colors">关于MBTI</Link>
            <Link to="/login" className="hover:text-secondary-teal transition-colors">登录</Link>
            <Link to="/register" className="hover:text-secondary-teal transition-colors">注册</Link>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-primary-blue py-4">
            <div className="container mx-auto px-4 flex flex-col space-y-4">
              <Link to="/" className="hover:text-secondary-teal transition-colors" onClick={() => setIsMenuOpen(false)}>首页</Link>
              <Link to="/test" className="hover:text-secondary-teal transition-colors" onClick={() => setIsMenuOpen(false)}>开始测试</Link>
              <Link to="/about" className="hover:text-secondary-teal transition-colors" onClick={() => setIsMenuOpen(false)}>关于MBTI</Link>
              <Link to="/login" className="hover:text-secondary-teal transition-colors" onClick={() => setIsMenuOpen(false)}>登录</Link>
              <Link to="/register" className="hover:text-secondary-teal transition-colors" onClick={() => setIsMenuOpen(false)}>注册</Link>
            </div>
          </div>
        )}
      </nav>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
      
      {/* Footer */}
      <footer className="bg-primary-blue text-white mt-12 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-playfair font-bold mb-4">MBTI测试</h3>
              <p className="text-sm text-gray-300">了解你的性格类型，发现你的潜力</p>
            </div>
            <div>
              <h3 className="text-lg font-playfair font-bold mb-4">快速链接</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-secondary-teal transition-colors">首页</Link></li>
                <li><Link to="/test" className="hover:text-secondary-teal transition-colors">开始测试</Link></li>
                <li><Link to="/about" className="hover:text-secondary-teal transition-colors">关于MBTI</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-playfair font-bold mb-4">联系我们</h3>
              <p className="text-sm text-gray-300">微信公众号：宁不吃香菜</p>
              <p className="text-sm text-gray-300">微信：nbcxc66666</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout