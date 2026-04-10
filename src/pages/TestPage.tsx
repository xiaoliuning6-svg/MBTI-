import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

// 完整题库：200题，每个维度50题
const fullQuestionBank = [
  // E/I 维度问题（50题）
  ...[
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
    { id: 16, question: '我喜欢在团队中工作', dimension: 'EI', weight: 1 },
    { id: 17, question: '我喜欢独立完成任务', dimension: 'EI', weight: -1 },
    { id: 18, question: '我经常主动组织社交活动', dimension: 'EI', weight: 1 },
    { id: 19, question: '我更喜欢被邀请而不是主动组织', dimension: 'EI', weight: -1 },
    { id: 20, question: '我在新环境中能够快速适应', dimension: 'EI', weight: 1 },
    { id: 21, question: '我在新环境中需要时间适应', dimension: 'EI', weight: -1 },
    { id: 22, question: '我喜欢成为焦点', dimension: 'EI', weight: 1 },
    { id: 23, question: '我不喜欢成为焦点', dimension: 'EI', weight: -1 },
    { id: 24, question: '我有很多不同类型的朋友', dimension: 'EI', weight: 1 },
    { id: 25, question: '我有几个非常亲密的朋友', dimension: 'EI', weight: -1 },
    { id: 26, question: '我喜欢通过电话或视频聊天', dimension: 'EI', weight: 1 },
    { id: 27, question: '我更喜欢文字沟通', dimension: 'EI', weight: -1 },
    { id: 28, question: '我经常参加各种活动', dimension: 'EI', weight: 1 },
    { id: 29, question: '我更喜欢选择性地参加活动', dimension: 'EI', weight: -1 },
    { id: 30, question: '我喜欢向别人介绍自己', dimension: 'EI', weight: 1 },
    { id: 31, question: '我更愿意别人来介绍我', dimension: 'EI', weight: -1 },
    { id: 32, question: '我喜欢在热闹的地方待着', dimension: 'EI', weight: 1 },
    { id: 33, question: '我更喜欢安静的环境', dimension: 'EI', weight: -1 },
    { id: 34, question: '我经常主动联系朋友', dimension: 'EI', weight: 1 },
    { id: 35, question: '我更喜欢朋友主动联系我', dimension: 'EI', weight: -1 },
    { id: 36, question: '我喜欢分享自己的生活', dimension: 'EI', weight: 1 },
    { id: 37, question: '我不喜欢过多暴露自己', dimension: 'EI', weight: -1 },
    { id: 38, question: '我在社交场合能够很快放松', dimension: 'EI', weight: 1 },
    { id: 39, question: '我在社交场合需要时间才能放松', dimension: 'EI', weight: -1 },
    { id: 40, question: '我喜欢与很多人保持联系', dimension: 'EI', weight: 1 },
    { id: 41, question: '我更喜欢与少数人深入交往', dimension: 'EI', weight: -1 },
    { id: 42, question: '我喜欢在公共场合发言', dimension: 'EI', weight: 1 },
    { id: 43, question: '我不喜欢在公共场合发言', dimension: 'EI', weight: -1 },
    { id: 44, question: '我觉得社交让我充满活力', dimension: 'EI', weight: 1 },
    { id: 45, question: '我觉得社交让我感到消耗', dimension: 'EI', weight: -1 },
    { id: 46, question: '我喜欢认识新朋友', dimension: 'EI', weight: 1 },
    { id: 47, question: '我更喜欢与老朋友相处', dimension: 'EI', weight: -1 },
    { id: 48, question: '我经常主动开启话题', dimension: 'EI', weight: 1 },
    { id: 49, question: '我更喜欢顺着别人的话题', dimension: 'EI', weight: -1 },
    { id: 50, question: '我喜欢在人群中待着', dimension: 'EI', weight: 1 },
  ],
  
  // S/N 维度问题（50题）
  ...[
    { id: 51, question: '我更关注现实中的具体细节，而不是抽象的概念', dimension: 'SN', weight: 1 },
    { id: 52, question: '我喜欢按照既定的计划行事', dimension: 'SN', weight: 1 },
    { id: 53, question: '我经常思考未来的可能性和发展趋势', dimension: 'SN', weight: -1 },
    { id: 54, question: '我更相信经验和事实，而不是直觉', dimension: 'SN', weight: 1 },
    { id: 55, question: '我喜欢探索新的想法和概念', dimension: 'SN', weight: -1 },
    { id: 56, question: '我关注事物的实际用途', dimension: 'SN', weight: 1 },
    { id: 57, question: '我喜欢思考事物的意义和价值', dimension: 'SN', weight: -1 },
    { id: 58, question: '我注重当前的现实情况', dimension: 'SN', weight: 1 },
    { id: 59, question: '我经常想象不同的可能性', dimension: 'SN', weight: -1 },
    { id: 60, question: '我喜欢具体的、可操作的任务', dimension: 'SN', weight: 1 },
    { id: 61, question: '我喜欢抽象的、理论性的思考', dimension: 'SN', weight: -1 },
    { id: 62, question: '我相信眼见为实', dimension: 'SN', weight: 1 },
    { id: 63, question: '我相信直觉和灵感', dimension: 'SN', weight: -1 },
    { id: 64, question: '我喜欢按照说明书和指南做事', dimension: 'SN', weight: 1 },
    { id: 65, question: '我喜欢探索新的方法和途径', dimension: 'SN', weight: -1 },
    { id: 66, question: '我更注重当下的体验', dimension: 'SN', weight: 1 },
    { id: 67, question: '我更注重未来的展望', dimension: 'SN', weight: -1 },
    { id: 68, question: '我喜欢动手实践', dimension: 'SN', weight: 1 },
    { id: 69, question: '我喜欢思考理论', dimension: 'SN', weight: -1 },
    { id: 70, question: '我更擅长处理具体的问题', dimension: 'SN', weight: 1 },
    { id: 71, question: '我更擅长处理抽象的问题', dimension: 'SN', weight: -1 },
    { id: 72, question: '我喜欢收集事实和数据', dimension: 'SN', weight: 1 },
    { id: 73, question: '我喜欢探索模式和规律', dimension: 'SN', weight: -1 },
    { id: 74, question: '我更相信过去的经验', dimension: 'SN', weight: 1 },
    { id: 75, question: '我更相信未来的可能性', dimension: 'SN', weight: -1 },
    { id: 76, question: '我喜欢按部就班地做事', dimension: 'SN', weight: 1 },
    { id: 77, question: '我喜欢尝试新的方法', dimension: 'SN', weight: -1 },
    { id: 78, question: '我更注重细节', dimension: 'SN', weight: 1 },
    { id: 79, question: '我更注重大局', dimension: 'SN', weight: -1 },
    { id: 80, question: '我喜欢实际的应用', dimension: 'SN', weight: 1 },
    { id: 81, question: '我喜欢理论的研究', dimension: 'SN', weight: -1 },
    { id: 82, question: '我更喜欢已知的事物', dimension: 'SN', weight: 1 },
    { id: 83, question: '我更喜欢未知的事物', dimension: 'SN', weight: -1 },
    { id: 84, question: '我喜欢重复做熟悉的事情', dimension: 'SN', weight: 1 },
    { id: 85, question: '我喜欢做新的、不同的事情', dimension: 'SN', weight: -1 },
    { id: 86, question: '我更注重实用性', dimension: 'SN', weight: 1 },
    { id: 87, question: '我更注重创新性', dimension: 'SN', weight: -1 },
    { id: 88, question: '我喜欢从经验中学习', dimension: 'SN', weight: 1 },
    { id: 89, question: '我喜欢从思考中学习', dimension: 'SN', weight: -1 },
    { id: 90, question: '我更关注现在的状态', dimension: 'SN', weight: 1 },
    { id: 91, question: '我更关注未来的潜力', dimension: 'SN', weight: -1 },
    { id: 92, question: '我喜欢具体的例子', dimension: 'SN', weight: 1 },
    { id: 93, question: '我喜欢抽象的比喻', dimension: 'SN', weight: -1 },
    { id: 94, question: '我更擅长记忆事实', dimension: 'SN', weight: 1 },
    { id: 95, question: '我更擅长理解概念', dimension: 'SN', weight: -1 },
    { id: 96, question: '我喜欢脚踏实地', dimension: 'SN', weight: 1 },
    { id: 97, question: '我喜欢仰望星空', dimension: 'SN', weight: -1 },
    { id: 98, question: '我更注重现实的可行性', dimension: 'SN', weight: 1 },
    { id: 99, question: '我更注重长远的可能性', dimension: 'SN', weight: -1 },
    { id: 100, question: '我喜欢已知的确定', dimension: 'SN', weight: 1 },
  ],
  
  // T/F 维度问题（50题）
  ...[
    { id: 101, question: '我在做决定时更注重逻辑和客观分析', dimension: 'TF', weight: 1 },
    { id: 102, question: '我认为规则和制度应该严格执行', dimension: 'TF', weight: 1 },
    { id: 103, question: '我在做决定时会考虑他人的感受', dimension: 'TF', weight: -1 },
    { id: 104, question: '我认为和谐的人际关系比追求真理更重要', dimension: 'TF', weight: -1 },
    { id: 105, question: '我喜欢用理性的方式解决问题', dimension: 'TF', weight: 1 },
    { id: 106, question: '我更看重公平和正义', dimension: 'TF', weight: 1 },
    { id: 107, question: '我更看重同情和理解', dimension: 'TF', weight: -1 },
    { id: 108, question: '我认为情感不应该影响决策', dimension: 'TF', weight: 1 },
    { id: 109, question: '我认为情感在决策中很重要', dimension: 'TF', weight: -1 },
    { id: 110, question: '我喜欢用数据和事实来支持我的观点', dimension: 'TF', weight: 1 },
    { id: 111, question: '我喜欢考虑他人的需求和感受', dimension: 'TF', weight: -1 },
    { id: 112, question: '我认为公正比宽容更重要', dimension: 'TF', weight: 1 },
    { id: 113, question: '我认为宽容比公正更重要', dimension: 'TF', weight: -1 },
    { id: 114, question: '我喜欢直接、坦诚的沟通方式', dimension: 'TF', weight: 1 },
    { id: 115, question: '我喜欢委婉、含蓄的沟通方式', dimension: 'TF', weight: -1 },
    { id: 116, question: '我更看重事情的对错', dimension: 'TF', weight: 1 },
    { id: 117, question: '我更看重人际关系的和谐', dimension: 'TF', weight: -1 },
    { id: 118, question: '我喜欢用逻辑分析问题', dimension: 'TF', weight: 1 },
    { id: 119, question: '我喜欢用感觉理解问题', dimension: 'TF', weight: -1 },
    { id: 120, question: '我认为原则很重要', dimension: 'TF', weight: 1 },
    { id: 121, question: '我认为人情很重要', dimension: 'TF', weight: -1 },
    { id: 122, question: '我更容易被理由说服', dimension: 'TF', weight: 1 },
    { id: 123, question: '我更容易被情感打动', dimension: 'TF', weight: -1 },
    { id: 124, question: '我喜欢客观的评价', dimension: 'TF', weight: 1 },
    { id: 125, question: '我喜欢善意的鼓励', dimension: 'TF', weight: -1 },
    { id: 126, question: '我更看重效率', dimension: 'TF', weight: 1 },
    { id: 127, question: '我更看重人情味', dimension: 'TF', weight: -1 },
    { id: 128, question: '我喜欢用标准衡量', dimension: 'TF', weight: 1 },
    { id: 129, question: '我喜欢用同理心理解', dimension: 'TF', weight: -1 },
    { id: 130, question: '我认为批评应该直接', dimension: 'TF', weight: 1 },
    { id: 131, question: '我认为批评应该委婉', dimension: 'TF', weight: -1 },
    { id: 132, question: '我更看重真相', dimension: 'TF', weight: 1 },
    { id: 133, question: '我更看重和谐', dimension: 'TF', weight: -1 },
    { id: 134, question: '我喜欢理性的讨论', dimension: 'TF', weight: 1 },
    { id: 135, question: '我喜欢温暖的交流', dimension: 'TF', weight: -1 },
    { id: 136, question: '我更注重结果的公平', dimension: 'TF', weight: 1 },
    { id: 137, question: '我更注重过程的和谐', dimension: 'TF', weight: -1 },
    { id: 138, question: '我相信道理', dimension: 'TF', weight: 1 },
    { id: 139, question: '我相信情感', dimension: 'TF', weight: -1 },
    { id: 140, question: '我更看重逻辑一致性', dimension: 'TF', weight: 1 },
    { id: 141, question: '我更看重情感共鸣', dimension: 'TF', weight: -1 },
    { id: 142, question: '我喜欢用头脑思考', dimension: 'TF', weight: 1 },
    { id: 143, question: '我喜欢用心去感受', dimension: 'TF', weight: -1 },
    { id: 144, question: '我更看重正确性', dimension: 'TF', weight: 1 },
    { id: 145, question: '我更看重认同感', dimension: 'TF', weight: -1 },
    { id: 146, question: '我喜欢分析优缺点', dimension: 'TF', weight: 1 },
    { id: 147, question: '我喜欢关注人的感受', dimension: 'TF', weight: -1 },
    { id: 148, question: '我更看重原则性', dimension: 'TF', weight: 1 },
    { id: 149, question: '我更看重灵活性', dimension: 'TF', weight: -1 },
    { id: 150, question: '我喜欢用理性判断', dimension: 'TF', weight: 1 },
  ],
  
  // J/P 维度问题（50题）
  ...[
    { id: 151, question: '我喜欢有计划、有组织的生活方式', dimension: 'JP', weight: 1 },
    { id: 152, question: '我倾向于在截止日期前完成任务', dimension: 'JP', weight: 1 },
    { id: 153, question: '我喜欢保持灵活性，不喜欢被计划束缚', dimension: 'JP', weight: -1 },
    { id: 154, question: '我更愿意随遇而安，而不是预先计划', dimension: 'JP', weight: -1 },
    { id: 155, question: '我喜欢把事情安排得井井有条', dimension: 'JP', weight: 1 },
    { id: 156, question: '我喜欢提前做好准备', dimension: 'JP', weight: 1 },
    { id: 157, question: '我喜欢即兴发挥，随机应变', dimension: 'JP', weight: -1 },
    { id: 158, question: '我觉得有明确的目标和计划很重要', dimension: 'JP', weight: 1 },
    { id: 159, question: '我觉得保持开放和灵活很重要', dimension: 'JP', weight: -1 },
    { id: 160, question: '我喜欢把工作做完再玩', dimension: 'JP', weight: 1 },
    { id: 161, question: '我喜欢边工作边玩，保持平衡', dimension: 'JP', weight: -1 },
    { id: 162, question: '我倾向于一次性完成任务', dimension: 'JP', weight: 1 },
    { id: 163, question: '我倾向于分多次完成任务', dimension: 'JP', weight: -1 },
    { id: 164, question: '我喜欢有结构和规律的生活', dimension: 'JP', weight: 1 },
    { id: 165, question: '我喜欢自由和随性的生活', dimension: 'JP', weight: -1 },
    { id: 166, question: '我喜欢制定详细的计划', dimension: 'JP', weight: 1 },
    { id: 167, question: '我喜欢保持计划的弹性', dimension: 'JP', weight: -1 },
    { id: 168, question: '我更喜欢确定的结果', dimension: 'JP', weight: 1 },
    { id: 169, question: '我更喜欢开放的可能性', dimension: 'JP', weight: -1 },
    { id: 170, question: '我喜欢提前规划好行程', dimension: 'JP', weight: 1 },
    { id: 171, question: '我喜欢即兴安排', dimension: 'JP', weight: -1 },
    { id: 172, question: '我更看重效率', dimension: 'JP', weight: 1 },
    { id: 173, question: '我更看重体验', dimension: 'JP', weight: -1 },
    { id: 174, question: '我喜欢有明确的截止日期', dimension: 'JP', weight: 1 },
    { id: 175, question: '我喜欢灵活的时间安排', dimension: 'JP', weight: -1 },
    { id: 176, question: '我喜欢整理和分类', dimension: 'JP', weight: 1 },
    { id: 177, question: '我喜欢随意和自然', dimension: 'JP', weight: -1 },
    { id: 178, question: '我更倾向于做决定', dimension: 'JP', weight: 1 },
    { id: 179, question: '我更倾向于保持选项', dimension: 'JP', weight: -1 },
    { id: 180, question: '我喜欢按时间表行事', dimension: 'JP', weight: 1 },
    { id: 181, question: '我喜欢随意安排时间', dimension: 'JP', weight: -1 },
    { id: 182, question: '我更喜欢结论', dimension: 'JP', weight: 1 },
    { id: 183, question: '我更喜欢探索', dimension: 'JP', weight: -1 },
    { id: 184, question: '我喜欢提前做好决定', dimension: 'JP', weight: 1 },
    { id: 185, question: '我喜欢最后一刻再决定', dimension: 'JP', weight: -1 },
    { id: 186, question: '我更看重秩序', dimension: 'JP', weight: 1 },
    { id: 187, question: '我更看重自由', dimension: 'JP', weight: -1 },
    { id: 188, question: '我喜欢有明确的目标', dimension: 'JP', weight: 1 },
    { id: 189, question: '我喜欢保持探索的状态', dimension: 'JP', weight: -1 },
    { id: 190, question: '我更喜欢完成感', dimension: 'JP', weight: 1 },
    { id: 191, question: '我更喜欢新鲜感', dimension: 'JP', weight: -1 },
    { id: 192, question: '我喜欢有条理的环境', dimension: 'JP', weight: 1 },
    { id: 193, question: '我喜欢轻松的环境', dimension: 'JP', weight: -1 },
    { id: 194, question: '我更倾向于规划', dimension: 'JP', weight: 1 },
    { id: 195, question: '我更倾向于适应', dimension: 'JP', weight: -1 },
    { id: 196, question: '我喜欢确定的安排', dimension: 'JP', weight: 1 },
    { id: 197, question: '我喜欢保持灵活性', dimension: 'JP', weight: -1 },
    { id: 198, question: '我更喜欢结构化', dimension: 'JP', weight: 1 },
    { id: 199, question: '我更喜欢开放', dimension: 'JP', weight: -1 },
    { id: 200, question: '我喜欢有计划地做事', dimension: 'JP', weight: 1 },
  ],
];

// 抽题函数
function getRandomQuestions(version: 'standard' | 'full') {
  const questionsPerDimension = version === 'standard' ? 23 : 50;
  const selectedQuestions = [];
  
  const questionsByDimension = {
    EI: fullQuestionBank.filter(q => q.dimension === 'EI'),
    SN: fullQuestionBank.filter(q => q.dimension === 'SN'),
    TF: fullQuestionBank.filter(q => q.dimension === 'TF'),
    JP: fullQuestionBank.filter(q => q.dimension === 'JP')
  };
  
  for (const [, questions] of Object.entries(questionsByDimension)) {
    const shuffled = [...questions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    selectedQuestions.push(...shuffled.slice(0, questionsPerDimension));
  }
  
  for (let i = selectedQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [selectedQuestions[i], selectedQuestions[j]] = [selectedQuestions[j], selectedQuestions[i]];
  }
  
  return selectedQuestions;
}

const TestPage = () => {
  const [testVersion, setTestVersion] = useState<'standard' | 'full' | null>(null);
  const [testQuestions, setTestQuestions] = useState<any[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [progress, setProgress] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    if (testQuestions.length > 0) {
      setProgress(((currentQuestion + 1) / testQuestions.length) * 100)
    }
  }, [currentQuestion, testQuestions.length])

  const startTest = (version: 'standard' | 'full') => {
    const questions = getRandomQuestions(version);
    setTestQuestions(questions);
    setAnswers(Array(questions.length).fill(0));
    setTestVersion(version);
    setCurrentQuestion(0);
  }

  const handleAnswerChange = (value: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = value
    setAnswers(newAnswers)
    
    if (currentQuestion < testQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1)
      }, 500)
    } else {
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

    const type = (
      (scores.EI > 0 ? 'E' : 'I') +
      (scores.SN > 0 ? 'S' : 'N') +
      (scores.TF > 0 ? 'T' : 'F') +
      (scores.JP > 0 ? 'J' : 'P')
    )

    localStorage.setItem('mbtiResult', JSON.stringify({ type, scores }))
    navigate('/results')
  }

  if (testVersion === null) {
    return (
      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-playfair font-bold mb-6 text-center">选择测试版本</h1>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div
              className="bg-white p-8 rounded-xl shadow-md border-2 border-transparent hover:border-primary-purple cursor-pointer transition-all"
              onClick={() => startTest('standard')}
            >
              <div className="text-center">
                <div className="text-6xl mb-4">📋</div>
                <h2 className="text-2xl font-playfair font-bold mb-2">标准版</h2>
                <div className="text-3xl font-bold text-primary-purple mb-4">92题</div>
                <p className="text-gray-600 mb-4">
                  参考官方Step I测试设计，约10-15分钟完成
                </p>
                <ul className="text-left text-sm text-gray-600 space-y-2">
                  <li>✓ 每个维度23-24题</li>
                  <li>✓ 快速获取准确结果</li>
                  <li>✓ 适合初次测试</li>
                </ul>
              </div>
            </div>
            
            <div
              className="bg-white p-8 rounded-xl shadow-md border-2 border-transparent hover:border-primary-purple cursor-pointer transition-all"
              onClick={() => startTest('full')}
            >
              <div className="text-center">
                <div className="text-6xl mb-4">✨</div>
                <h2 className="text-2xl font-playfair font-bold mb-2">完整版</h2>
                <div className="text-3xl font-bold text-primary-purple mb-4">200题</div>
                <p className="text-gray-600 mb-4">
                  深度完整版测试，约20-30分钟完成
                </p>
                <ul className="text-left text-sm text-gray-600 space-y-2">
                  <li>✓ 每个维度50题</li>
                  <li>✓ 最高精准度结果</li>
                  <li>✓ 适合深度了解自己</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
        
        <div className="bg-gray-50 p-6 rounded-lg max-w-4xl mx-auto">
          <h3 className="text-xl font-playfair font-bold mb-3">测试说明</h3>
          <div className="text-sm text-gray-600 space-y-2">
            <p>• 请根据你的真实情况回答每个问题，不要过度思考</p>
            <p>• 选择答案后会自动跳到下一题</p>
            <p>• 标准版参考官方MBTI® Global Step I™（92题）配置</p>
            <p>• 完整版提供更深入的性格分析</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="w-full bg-gray-200 rounded-full h-4">
        <motion.div 
          className="bg-primary-purple h-4 rounded-full" 
          style={{ width: `${progress}%` }}
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <div className="text-sm text-gray-600 flex justify-between items-center">
        <span>问题 {currentQuestion + 1} / {testQuestions.length}</span>
        <span className="bg-primary-purple/10 text-primary-purple px-3 py-1 rounded-full text-xs font-bold">
          {testVersion === 'standard' ? '标准版' : '完整版'}
        </span>
      </div>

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

      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-playfair font-bold mb-2">测试说明</h3>
        <p className="text-sm text-gray-600">
          请根据你的真实情况回答每个问题，不要过度思考。{testVersion === 'standard' ? '标准版93题' : '完整版200题'}，选择答案后自动跳转。
        </p>
      </div>
    </div>
  )
}

export default TestPage
