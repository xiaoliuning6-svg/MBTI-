import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // 模拟登录逻辑
    if (email && password) {
      // 保存登录状态到本地存储
      localStorage.setItem('user', JSON.stringify({ email }))
      navigate('/')
    } else {
      setError('请填写所有字段')
    }
  }

  return (
    <motion.div 
      className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-md"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-3xl font-playfair font-bold mb-6">登录</h2>
      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="text-left">
          <label htmlFor="email" className="block mb-2 font-medium">邮箱</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-purple"
            required
          />
        </div>
        <div className="text-left">
          <label htmlFor="password" className="block mb-2 font-medium">密码</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-purple"
            required
          />
        </div>
        <button 
          type="submit"
          className="w-full bg-primary-purple text-white font-bold py-3 px-6 rounded-lg hover:bg-primary-purple/90 transition-colors"
        >
          登录
        </button>
      </form>
      <div className="mt-6 text-center">
        <p className="text-gray-600">
          还没有账户？ <Link to="/register" className="text-primary-purple hover:underline">注册</Link>
        </p>
      </div>
    </motion.div>
  )
}

export default LoginPage