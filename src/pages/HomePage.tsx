import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Brain, Briefcase, Heart } from 'lucide-react'

const HomePage = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <motion.section 
        className="bg-gradient-to-br from-primary-blue to-primary-purple text-white py-20 rounded-2xl shadow-lg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4">
          <motion.h1 
            className="text-4xl md:text-6xl font-playfair font-bold mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            了解你的性格类型
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            通过科学的MBTI测试，发现你的独特性格特质，解锁个人成长和职业发展的潜力
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <Link to="/test">
              <button className="bg-white text-primary-blue font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-100 transition-colors shadow-lg">
                开始测试
              </button>
            </Link>
          </motion.div>
        </div>
      </motion.section>
      
      {/* Test Introduction */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-playfair font-bold mb-12">什么是MBTI测试？</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-lg mb-4">
                MBTI（迈尔斯-布里格斯类型指标）是一种广泛使用的人格评估工具，通过四个维度来描述个人的行为偏好：
              </p>
              <ul className="space-y-3 text-left">
                <li className="flex items-start">
                  <span className="bg-primary-purple text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1">E/I</span>
                  <span><strong>精力来源</strong>：外向 (E) 或内向 (I)</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary-purple text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1">S/N</span>
                  <span><strong>认知方式</strong>：实感 (S) 或直觉 (N)</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary-purple text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1">T/F</span>
                  <span><strong>决策方式</strong>：思考 (T) 或情感 (F)</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary-purple text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1">J/P</span>
                  <span><strong>生活态度</strong>：判断 (J) 或感知 (P)</span>
                </li>
              </ul>
            </div>
            <div className="bg-gray-100 rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-playfair font-bold mb-4">测试流程</h3>
              <ol className="space-y-4 text-left">
                <li className="flex items-start">
                  <span className="bg-secondary-teal text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1">1</span>
                  <span>回答约60-80个选择题</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-secondary-teal text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1">2</span>
                  <span>系统分析你的回答</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-secondary-teal text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1">3</span>
                  <span>生成详细的性格类型报告</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-secondary-teal text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1">4</span>
                  <span>获得个性化的职业和人际关系建议</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Overview */}
      <section className="py-12 bg-gray-50 rounded-2xl">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-playfair font-bold mb-12">测试优势</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-md"
              whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-primary-purple/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <User size={32} className="text-primary-purple" />
              </div>
              <h3 className="text-xl font-playfair font-bold mb-2">自我认知</h3>
              <p className="text-gray-600">深入了解自己的性格特质、优势和潜在发展领域</p>
            </motion.div>
            
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-md"
              whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-primary-purple/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Brain size={32} className="text-primary-purple" />
              </div>
              <h3 className="text-xl font-playfair font-bold mb-2">职业规划</h3>
              <p className="text-gray-600">根据你的性格类型获得个性化的职业建议和发展方向</p>
            </motion.div>
            
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-md"
              whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-primary-purple/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Briefcase size={32} className="text-primary-purple" />
              </div>
              <h3 className="text-xl font-playfair font-bold mb-2">团队协作</h3>
              <p className="text-gray-600">了解如何与不同性格类型的人有效合作，提升团队效率</p>
            </motion.div>
            
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-md"
              whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-primary-purple/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Heart size={32} className="text-primary-purple" />
              </div>
              <h3 className="text-xl font-playfair font-bold mb-2">人际关系</h3>
              <p className="text-gray-600">获得与不同性格类型相处的建议，改善人际关系</p>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-12 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-playfair font-bold mb-6">准备好发现你的性格类型了吗？</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            只需15-20分钟，你将获得一份详细的性格分析报告，帮助你更好地了解自己
          </p>
          <Link to="/test">
            <button className="bg-primary-purple text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-primary-purple/90 transition-colors shadow-lg">
              立即开始测试
            </button>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage