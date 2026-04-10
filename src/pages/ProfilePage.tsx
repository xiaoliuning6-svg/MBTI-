import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const ProfilePage = () => {
  const [user, setUser] = useState<any>(null)
  const [testHistory, setTestHistory] = useState<any[]>([])
  const navigate = useNavigate()

  useEffect(() => {
    // 从本地存储获取用户信息
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    } else {
      // 如果未登录，重定向到登录页面
      navigate('/login')
    }

    // 模拟测试历史数据
    const mockHistory = [
      {
        id: 1,
        type: 'INFJ',
        date: '2024-04-01',
        scores: { EI: -10, SN: -15, TF: -5, JP: 8 }
      },
      {
        id: 2,
        type: 'INTJ',
        date: '2024-03-15',
        scores: { EI: -12, SN: -18, TF: 10, JP: 12 }
      }
    ]
    setTestHistory(mockHistory)
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/login')
  }

  if (!user) {
    return <div className="text-center py-12">加载中...</div>
  }

  return (
    <div className="space-y-8">
      {/* User Profile */}
      <motion.section 
        className="bg-gradient-to-br from-primary-blue to-primary-purple text-white py-12 rounded-2xl shadow-lg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-playfair font-bold mb-4">个人资料</h2>
          <p className="text-xl mb-6">欢迎回来，{user.name || user.email}！</p>
          <button 
            onClick={handleLogout}
            className="bg-white text-primary-blue font-bold py-2 px-6 rounded-lg hover:bg-gray-100 transition-colors"
          >
            退出登录
          </button>
        </div>
      </motion.section>

      {/* Test History */}
      <section className="bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-3xl font-playfair font-bold mb-6">测试历史</h2>
        {testHistory.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border px-4 py-3 text-left">测试日期</th>
                  <th className="border px-4 py-3 text-left">性格类型</th>
                  <th className="border px-4 py-3 text-left">操作</th>
                </tr>
              </thead>
              <tbody>
                {testHistory.map((test) => (
                  <tr key={test.id} className="hover:bg-gray-50">
                    <td className="border px-4 py-3">{test.date}</td>
                    <td className="border px-4 py-3 font-bold">{test.type}</td>
                    <td className="border px-4 py-3">
                      <button className="text-primary-purple hover:underline">查看详情</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-600">你还没有测试记录，<a href="/test" className="text-primary-purple hover:underline">开始测试</a>吧！</p>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 p-8 rounded-xl text-center">
        <h2 className="text-3xl font-playfair font-bold mb-6">再次测试</h2>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          定期测试可以帮助你了解自己的性格变化，发现新的潜力和优势
        </p>
        <a href="/test">
          <button className="bg-primary-purple text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-primary-purple/90 transition-colors shadow-lg">
            开始新测试
          </button>
        </a>
      </section>
    </div>
  )
}

export default ProfilePage