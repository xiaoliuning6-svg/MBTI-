import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

// 测试问题数据
const testQuestions = [
  // E/I 维度问题
  { id: 1, question: '我更喜欢在社交活动中度过周末，而不是独自在家休息', dimension: 'EI', weight: 1 },
  { id: 2, question: '我倾向于在做出决定前先与他人讨论', dimension: 'EI', weight: 1 },
  { id: 3, question: '我觉得长时间的社交活动会让我感到疲惫', dimension: 'EI', weight: -1 },
  { id: 4, question: '我更喜欢在安静的环境中工作', dimension: 'EI', weight: -1 },
  { id: 5, question: '我很容易与陌生人建立联系', dimension: 'EI', weight: 1 },
  { id: 6, question: '我在人群中感到精力充沛', dimension: 'EI', weight: 1 },
  { id: 7, question: '我需要时间独处来恢复精力', dimension: 'EI', weight: -1 },
  { id: 8, question: '我喜欢与他人分享我的想法', dimension: 'EI', weight: 1 },
  { id: 9, question: '我更愿意在做出决定后再与他人分享', dimension: 'EI', weight: -1 },
  { id: 10, question: '我喜欢参加大型聚会和活动', dimension: 'EI', weight: 1 },
  { id: 11, question: '我更享受一对一的深入交流', dimension: 'EI', weight: -1 },
  { id: 12, question: '我倾向于主动与他人发起对话', dimension: 'EI', weight: 1 },
  { id: 13, question: '我更喜欢倾听而不是说话', dimension: 'EI', weight: -1 },
  { id: 14, question: '我觉得社交网络是保持联系的重要方式', dimension: 'EI', weight: 1 },
  { id: 15, question: '我觉得社交媒体会让我感到疲惫', dimension: 'EI', weight: -1 },
  
  // S/N 维度问题
  { id: 16, question: '我更关注现实中的具体细节，而不是抽象的概念', dimension: 'SN', weight: 1 },
  { id: 17, question: '我喜欢按照既定的计划行事', dimension: 'SN', weight: 1 },
  { id: 18, question: '我经常思考未来的可能性和发展趋势', dimension: 'SN', weight: -1 },
  { id: 19, question: '我更相信经验和事实，而不是直觉', dimension: 'SN', weight: 1 },
  { id: 20, question: '我喜欢探索新的想法和概念', dimension: 'SN', weight: -1 },
  { id: 21, question: '我关注事物的实际用途', dimension: 'SN', weight: 1 },
  { id: 22, question: '我喜欢思考事物的意义和价值', dimension: 'SN', weight: -1 },
  { id: 23, question: '我注重当前的现实情况', dimension: 'SN', weight: 1 },
  { id: 24, question: '我经常想象不同的可能性', dimension: 'SN', weight: -1 },
  { id: 25, question: '我喜欢具体的、可操作的任务', dimension: 'SN', weight: 1 },
  { id: 26, question: '我喜欢抽象的、理论性的思考', dimension: 'SN', weight: -1 },
  { id: 27, question: '我相信眼见为实', dimension: 'SN', weight: 1 },
  { id: 28, question: '我相信直觉和灵感', dimension: 'SN', weight: -1 },
  { id: 29, question: '我喜欢按照说明书和指南做事', dimension: 'SN', weight: 1 },
  { id: 30, question: '我喜欢探索新的方法和途径', dimension: 'SN', weight: -1 },
  
  // T/F 维度问题
  { id: 31, question: '我在做决定时更注重逻辑和客观分析', dimension: 'TF', weight: 1 },
  { id: 32, question: '我认为规则和制度应该严格执行', dimension: 'TF', weight: 1 },
  { id: 33, question: '我在做决定时会考虑他人的感受', dimension: 'TF', weight: -1 },
  { id: 34, question: '我认为和谐的人际关系比追求真理更重要', dimension: 'TF', weight: -1 },
  { id: 35, question: '我喜欢用理性的方式解决问题', dimension: 'TF', weight: 1 },
  { id: 36, question: '我更看重公平和正义', dimension: 'TF', weight: 1 },
  { id: 37, question: '我更看重同情和理解', dimension: 'TF', weight: -1 },
  { id: 38, question: '我认为情感不应该影响决策', dimension: 'TF', weight: 1 },
  { id: 39, question: '我认为情感在决策中很重要', dimension: 'TF', weight: -1 },
  { id: 40, question: '我喜欢用数据和事实来支持我的观点', dimension: 'TF', weight: 1 },
  { id: 41, question: '我喜欢考虑他人的需求和感受', dimension: 'TF', weight: -1 },
  { id: 42, question: '我认为公正比宽容更重要', dimension: 'TF', weight: 1 },
  { id: 43, question: '我认为宽容比公正更重要', dimension: 'TF', weight: -1 },
  { id: 44, question: '我喜欢直接、坦诚的沟通方式', dimension: 'TF', weight: 1 },
  { id: 45, question: '我喜欢委婉、含蓄的沟通方式', dimension: 'TF', weight: -1 },
  
  // J/P 维度问题
  { id: 46, question: '我喜欢有计划、有组织的生活方式', dimension: 'JP', weight: 1 },
  { id: 47, question: '我倾向于在截止日期前完成任务', dimension: 'JP', weight: 1 },
  { id: 48, question: '我喜欢保持灵活性，不喜欢被计划束缚', dimension: 'JP', weight: -1 },
  { id: 49, question: '我更愿意随遇而安，而不是预先计划', dimension: 'JP', weight: -1 },
  { id: 50, question: '我喜欢把事情安排得井井有条', dimension: 'JP', weight: 1 },
  { id: 51, question: '我喜欢提前做好准备', dimension: 'JP', weight: 1 },
  { id: 52, question: '我喜欢即兴发挥，随机应变', dimension: 'JP', weight: -1 },
  { id: 53, question: '我觉得有明确的目标和计划很重要', dimension: 'JP', weight: 1 },
  { id: 54, question: '我觉得保持开放和灵活很重要', dimension: 'JP', weight: -1 },
  { id: 55, question: '我喜欢把工作做完再玩', dimension: 'JP', weight: 1 },
  { id: 56, question: '我喜欢边工作边玩，保持平衡', dimension: 'JP', weight: -1 },
  { id: 57, question: '我倾向于一次性完成任务', dimension: 'JP', weight: 1 },
  { id: 58, question: '我倾向于分多次完成任务', dimension: 'JP', weight: -1 },
  { id: 59, question: '我喜欢有结构和规律的生活', dimension: 'JP', weight: 1 },
  { id: 60, question: '我喜欢自由和 spontaneity 的生活', dimension: 'JP', weight: -1 },
]

const TestPage = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>(Array(testQuestions.length).fill(0))
  const [progress, setProgress] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    setProgress(((currentQuestion + 1) / testQuestions.length) * 100)
  }, [currentQuestion])

  const handleAnswerChange = (value: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = value
    setAnswers(newAnswers)
    
    // 自动跳转到下一题
    if (currentQuestion < testQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1)
      }, 500) // 延迟500ms，让用户看到选择结果
    } else {
      // 最后一题选择后直接提交
      setTimeout(() => {
        handleSubmit()
      }, 500)
    }
  }

  const handleNext = () => {
    if (currentQuestion < testQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = () => {
    // 计算得分
    const scores = {
      EI: 0,
      SN: 0,
      TF: 0,
      JP: 0
    }

    testQuestions.forEach((question, index) => {
      const answer = answers[index]
      scores[question.dimension as keyof typeof scores] += answer * question.weight
    })

    // 确定性格类型
    const type = (
      (scores.EI > 0 ? 'E' : 'I') +
      (scores.SN > 0 ? 'S' : 'N') +
      (scores.TF > 0 ? 'T' : 'F') +
      (scores.JP > 0 ? 'J' : 'P')
    )

    // 保存结果到本地存储并跳转到结果页面
    localStorage.setItem('mbtiResult', JSON.stringify({ type, scores }))
    navigate('/results')
  }

  return (
    <div className="space-y-8">
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-4">
        <motion.div 
          className="bg-primary-purple h-4 rounded-full" 
          style={{ width: `${progress}%` }}
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <div className="text-sm text-gray-600">
        问题 {currentQuestion + 1} / {testQuestions.length}
      </div>

      {/* Question Card */}
      <motion.div 
        className="bg-white p-8 rounded-xl shadow-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-playfair font-bold mb-6 text-left">
          {testQuestions[currentQuestion].question}
        </h2>
        
        <div className="space-y-4 text-left">
          {[1, 2, 3, 4, 5].map((value) => (
            <label key={value} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name={`question-${currentQuestion}`}
                value={value}
                checked={answers[currentQuestion] === value}
                onChange={() => handleAnswerChange(value)}
                className="w-5 h-5 text-primary-purple focus:ring-primary-purple"
              />
              <span className="text-gray-700">
                {value === 1 && '非常不同意'}
                {value === 2 && '不同意'}
                {value === 3 && '中立'}
                {value === 4 && '同意'}
                {value === 5 && '非常同意'}
              </span>
            </label>
          ))}
        </div>
      </motion.div>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <button 
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className="bg-gray-200 text-gray-700 font-bold py-2 px-6 rounded-lg hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          上一题
        </button>
        
        {currentQuestion === testQuestions.length - 1 ? (
          <button 
            onClick={handleSubmit}
            disabled={answers[currentQuestion] === 0}
            className="bg-primary-purple text-white font-bold py-2 px-6 rounded-lg hover:bg-primary-purple/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            提交测试
          </button>
        ) : (
          <button 
            onClick={handleNext}
            disabled={answers[currentQuestion] === 0}
            className="bg-primary-purple text-white font-bold py-2 px-6 rounded-lg hover:bg-primary-purple/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            下一题
          </button>
        )}
      </div>

      {/* Test Instructions */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-playfair font-bold mb-2">测试说明</h3>
        <p className="text-sm text-gray-600">
          请根据你的真实情况回答每个问题，不要过度思考。选择最符合你实际情况的选项，而不是你认为应该选择的选项。
        </p>
      </div>
    </div>
  )
}

export default TestPage