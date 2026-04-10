import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Radar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js'
import { Share2, Download, Save, ArrowLeft } from 'lucide-react'

// 注册Chart.js组件
ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
)

// 性格类型描述数据
const personalityDescriptions = {
  ISTJ: {
    name: '检查员',
    description: '安静、严肃，通过专注和可靠性获得成功。实际、逻辑、真实、负责，决定有逻辑性并一步步地朝着目标前进，不易分心。',
    strengths: ['可靠', '务实', '有责任感', '逻辑思维'],
    weaknesses: ['过于传统', '不善于表达情感', '对变化适应慢'],
    careers: ['会计', '审计师', '工程师', '警察', '军事人员']
  },
  ISFJ: {
    name: '守护者',
    description: '安静、友好、有责任感和良知。坚定地致力于完成他们的义务，全面、勤勉、精确，忠诚、体贴，关注他人的感受。',
    strengths: ['有同情心', '乐于助人', '注重细节', '忠诚'],
    weaknesses: ['过于无私', '容易感到压力', '不善于接受批评'],
    careers: ['护士', '教师', '社工', '行政助理', '图书管理员']
  },
  INFJ: {
    name: '咨询师',
    description: '寻求意义和联系的理想主义者，对人有深刻的理解。有责任感，坚持自己的价值观，对如何更好地服务于大众有清晰的愿景。',
    strengths: ['有洞察力', '有同理心', '理想主义', '有创造力'],
    weaknesses: ['过于理想化', '容易感到压力', '对批评敏感'],
    careers: ['心理咨询师', '作家', '教师', '社会工作者', '精神健康顾问']
  },
  INTJ: {
    name: '建筑师',
    description: '具有创新思维的战略思想家，对知识有强烈的追求。独立、有洞察力，善于规划和执行复杂的项目，重视智力和能力。',
    strengths: ['有战略思维', '独立', '逻辑分析能力强', '有创造力'],
    weaknesses: ['过于理性', '对他人感受不敏感', '过于完美主义'],
    careers: ['科学家', '工程师', '建筑师', '战略顾问', '研究员']
  },
  ISTP: {
    name: '鉴赏家',
    description: '灵活、有忍耐力，是冷静的观察者直到有问题出现，然后迅速行动找到实用的解决方法。注重实效，善于分析，对因果关系有天生的理解能力。',
    strengths: ['务实', '灵活', '善于解决问题', '冷静'],
    weaknesses: ['过于冲动', '对规则不重视', '不善于表达情感'],
    careers: ['机械师', '工程师', '运动员', '警察', '消防员']
  },
  ISFP: {
    name: '探险家',
    description: '安静、友好、敏感、善良。享受当下的生活，喜欢有自己的空间，忠于自己的价值观和所爱的人。',
    strengths: ['有艺术天赋', '灵活', '有同情心', '注重和谐'],
    weaknesses: ['过于敏感', '对冲突感到不适', '缺乏规划'],
    careers: ['艺术家', '设计师', '护士', '兽医', '厨师']
  },
  INFP: {
    name: '调停者',
    description: '理想主义者，忠于自己的价值观和他人。希望外部生活与自己的价值观保持一致，好奇心强，适应力强，致力于实现自己的理想。',
    strengths: ['理想主义', '有创造力', '有同理心', '忠诚'],
    weaknesses: ['过于理想化', '对批评敏感', '容易感到压力'],
    careers: ['作家', '艺术家', '心理咨询师', '社工', '教师']
  },
  INTP: {
    name: '逻辑学家',
    description: '对理论和抽象概念有强烈的兴趣，喜欢探索可能性和解决难题。安静、灵活，有创造性思维，对知识有永不满足的渴望。',
    strengths: ['逻辑思维', '有创造力', '独立', '好奇心强'],
    weaknesses: ['过于理论化', '对社交互动不感兴趣', '缺乏实用性'],
    careers: ['科学家', '程序员', '数学家', '哲学家', '研究员']
  },
  ESTP: {
    name: '企业家',
    description: '灵活、外向，对新的经历和冒险充满热情。实用、注重结果，善于在危机中思考，享受物质享受和生活的多样性。',
    strengths: ['自信', '灵活', '善于社交', '务实'],
    weaknesses: ['冲动', '缺乏耐心', '对长期规划不感兴趣'],
    careers: ['企业家', '销售', '运动员', '警察', '消防员']
  },
  ESFP: {
    name: '表演者',
    description: '外向、友好、接受力强，享受生活中每一刻。喜欢与他人互动，善于创造和谐的氛围，对新的体验持开放态度。',
    strengths: ['热情', '善于社交', '有活力', '善于表达'],
    weaknesses: ['冲动', '对批评敏感', '缺乏规划'],
    careers: ['演员', '销售', '公关', '导游', '活动策划']
  },
  ENFP: {
    name: '竞选者',
    description: '热情、有创造力、富有想象力，总是寻找新的可能性。充满活力，善于与人交往，对生活持乐观态度。',
    strengths: ['热情', '有创造力', '善于社交', '理想主义'],
    weaknesses: ['缺乏专注力', '对细节不重视', '容易感到压力'],
    careers: ['市场营销', '公关', '教师', '作家', '社会工作者']
  },
  ENTP: {
    name: '辩论家',
    description: '聪明、好奇、善于分析，喜欢挑战传统思维。机智、有创造力，善于发现可能性和解决问题。',
    strengths: ['机智', '有创造力', '善于分析', '自信'],
    weaknesses: ['过于辩论', '对他人感受不敏感', '缺乏专注力'],
    careers: ['律师', '企业家', '记者', '科学家', '设计师']
  },
  ESTJ: {
    name: '执行官',
    description: '实际、现实主义，善于组织和管理。有责任感，重视传统和规则，善于制定和执行计划。',
    strengths: ['有组织能力', '有责任感', '务实', '果断'],
    weaknesses: ['过于严格', '对变化适应慢', '对他人感受不敏感'],
    careers: ['管理者', '律师', '军官', '项目经理', '财务主管']
  },
  ESFJ: {
    name: '领事',
    description: '热情、友好、有责任感，善于与人交往。重视和谐的人际关系，善于组织和管理，致力于为他人服务。',
    strengths: ['热情', '有责任感', '善于社交', '有组织能力'],
    weaknesses: ['过于关注他人看法', '对批评敏感', '难以说"不"'],
    careers: ['教师', '护士', '社工', '销售', '行政主管']
  },
  ENFJ: {
    name: ' protagonist',
    description: '热情、有魅力、有责任感，善于激励和引导他人。理想主义，善于理解他人的需求，致力于实现共同的目标。',
    strengths: ['有领导力', '有同理心', '热情', '善于社交'],
    weaknesses: ['过于理想化', '对批评敏感', '承担过多责任'],
    careers: ['教师', '咨询师', '管理者', '政治家', '社会工作者']
  },
  ENTJ: {
    name: '指挥官',
    description: '果断、有领导力，善于制定和执行计划。有战略思维，重视效率和结果，善于组织和管理。',
    strengths: ['有领导力', '有战略思维', '果断', '自信'],
    weaknesses: ['过于直接', '对他人感受不敏感', '过于控制欲'],
    careers: ['管理者', '企业家', '律师', '军官', '政治家']
  }
}

const ResultsPage = () => {
  const [result, setResult] = useState<any>(null)
  const [personalityType, setPersonalityType] = useState<string>('')
  const [personalityInfo, setPersonalityInfo] = useState<any>(null)
  const navigate = useNavigate()

  useEffect(() => {
    // 从本地存储获取测试结果
    const savedResult = localStorage.getItem('mbtiResult')
    if (savedResult) {
      const parsedResult = JSON.parse(savedResult)
      setResult(parsedResult)
      setPersonalityType(parsedResult.type)
      setPersonalityInfo(personalityDescriptions[parsedResult.type as keyof typeof personalityDescriptions])
    } else {
      // 如果没有结果，重定向到首页
      navigate('/')
    }
  }, [navigate])

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: '我的MBTI性格测试结果',
        text: `我是${personalityInfo?.name} (${personalityType})！来MBTI测试网站了解你的性格类型吧！`,
        url: window.location.href
      })
    } else {
      // 复制链接到剪贴板
      navigator.clipboard.writeText(window.location.href)
      alert('链接已复制到剪贴板！')
    }
  }

  const handleDownload = () => {
    // 生成PDF（简化版，实际项目中可能需要使用PDF库）
    alert('PDF下载功能正在开发中！')
  }

  const handleSave = () => {
    // 保存结果到用户账户（如果已登录）
    alert('保存功能正在开发中！')
  }

  if (!result || !personalityInfo) {
    return <div className="text-center py-12">加载中...</div>
  }

  // 准备雷达图数据
  const radarData = {
    labels: ['外向性', '实感', '思考', '判断'],
    datasets: [
      {
        label: '性格倾向',
        data: [
          result.scores.EI > 0 ? result.scores.EI / 15 * 100 : 100 - Math.abs(result.scores.EI) / 15 * 100,
          result.scores.SN > 0 ? result.scores.SN / 15 * 100 : 100 - Math.abs(result.scores.SN) / 15 * 100,
          result.scores.TF > 0 ? result.scores.TF / 15 * 100 : 100 - Math.abs(result.scores.TF) / 15 * 100,
          result.scores.JP > 0 ? result.scores.JP / 15 * 100 : 100 - Math.abs(result.scores.JP) / 15 * 100
        ],
        backgroundColor: 'rgba(126, 87, 194, 0.2)',
        borderColor: 'rgba(126, 87, 194, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(126, 87, 194, 1)'
      }
    ]
  }

  const radarOptions = {
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 20
        }
      }
    }
  }

  return (
    <div className="space-y-12">
      {/* Result Header */}
      <motion.section 
        className="bg-gradient-to-br from-primary-blue to-primary-purple text-white py-16 rounded-2xl shadow-lg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4">
          <motion.h1 
            className="text-4xl md:text-6xl font-playfair font-bold mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            你的性格类型是
          </motion.h1>
          <motion.div
            className="text-6xl md:text-8xl font-bold mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            {personalityType}
          </motion.div>
          <motion.h2 
            className="text-2xl md:text-3xl font-playfair"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            {personalityInfo.name}
          </motion.h2>
        </div>
      </motion.section>

      {/* Personality Description */}
      <section className="bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-3xl font-playfair font-bold mb-6">关于你的性格</h2>
        <p className="text-lg mb-8">{personalityInfo.description}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-playfair font-bold mb-4 text-secondary-teal">优势</h3>
            <ul className="space-y-2 text-left">
              {personalityInfo.strengths.map((strength: string, index: number) => (
                <li key={index} className="flex items-center">
                  <span className="text-secondary-teal mr-2">•</span>
                  {strength}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-playfair font-bold mb-4 text-primary-purple">潜在发展领域</h3>
            <ul className="space-y-2 text-left">
              {personalityInfo.weaknesses.map((weakness: string, index: number) => (
                <li key={index} className="flex items-center">
                  <span className="text-primary-purple mr-2">•</span>
                  {weakness}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Detailed Breakdown */}
      <section className="bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-3xl font-playfair font-bold mb-6">详细分析</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-xl font-playfair font-bold mb-4">性格维度得分</h3>
            <div className="space-y-4 text-left">
              <div>
                <div className="flex justify-between mb-1">
                  <span>外向 (E) / 内向 (I)</span>
                  <span>{result.scores.EI > 0 ? '外向' : '内向'}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary-blue h-2 rounded-full" 
                    style={{ width: `${Math.abs(result.scores.EI) / 15 * 100}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>实感 (S) / 直觉 (N)</span>
                  <span>{result.scores.SN > 0 ? '实感' : '直觉'}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary-purple h-2 rounded-full" 
                    style={{ width: `${Math.abs(result.scores.SN) / 15 * 100}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>思考 (T) / 情感 (F)</span>
                  <span>{result.scores.TF > 0 ? '思考' : '情感'}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-secondary-teal h-2 rounded-full" 
                    style={{ width: `${Math.abs(result.scores.TF) / 15 * 100}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>判断 (J) / 感知 (P)</span>
                  <span>{result.scores.JP > 0 ? '判断' : '感知'}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary-blue h-2 rounded-full" 
                    style={{ width: `${Math.abs(result.scores.JP) / 15 * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="h-80">
            <Radar data={radarData} options={radarOptions} />
          </div>
        </div>
      </section>

      {/* Career Recommendations */}
      <section className="bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-3xl font-playfair font-bold mb-6">职业建议</h2>
        <p className="text-lg mb-6">基于你的性格类型，以下是可能适合你的职业：</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {personalityInfo.careers.map((career: string, index: number) => (
            <motion.div 
              key={index}
              className="bg-gray-50 p-4 rounded-lg text-center"
              whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
              transition={{ duration: 0.3 }}
            >
              {career}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Action Buttons */}
      <section className="flex flex-wrap justify-center gap-4">
        <button 
          onClick={handleShare}
          className="flex items-center space-x-2 bg-primary-purple text-white font-bold py-3 px-6 rounded-lg hover:bg-primary-purple/90 transition-colors shadow-md"
        >
          <Share2 size={20} />
          <span>分享结果</span>
        </button>
        <button 
          onClick={handleDownload}
          className="flex items-center space-x-2 bg-primary-blue text-white font-bold py-3 px-6 rounded-lg hover:bg-primary-blue/90 transition-colors shadow-md"
        >
          <Download size={20} />
          <span>下载报告</span>
        </button>
        <button 
          onClick={handleSave}
          className="flex items-center space-x-2 bg-secondary-teal text-white font-bold py-3 px-6 rounded-lg hover:bg-secondary-teal/90 transition-colors shadow-md"
        >
          <Save size={20} />
          <span>保存结果</span>
        </button>
        <button 
          onClick={() => navigate('/test')}
          className="flex items-center space-x-2 bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-lg hover:bg-gray-300 transition-colors shadow-md"
        >
          <ArrowLeft size={20} />
          <span>重新测试</span>
        </button>
      </section>
    </div>
  )
}

export default ResultsPage