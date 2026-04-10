import { motion } from 'framer-motion'

const AboutPage = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <motion.section 
        className="bg-gradient-to-br from-primary-blue to-primary-purple text-white py-16 rounded-2xl shadow-lg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-playfair font-bold mb-6">关于MBTI</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            了解MBTI性格测试的历史、理论基础和应用价值
          </p>
        </div>
      </motion.section>

      {/* MBTI Theory */}
      <section className="bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-3xl font-playfair font-bold mb-6">MBTI理论基础</h2>
        <div className="text-left space-y-4">
          <p className="text-lg">
            MBTI（迈尔斯-布里格斯类型指标）是由凯瑟琳·布里格斯和她的女儿伊莎贝尔·布里格斯·迈尔斯在20世纪中期开发的一种人格评估工具。它基于瑞士心理学家卡尔·荣格的心理类型理论，旨在帮助人们了解自己的性格偏好。
          </p>
          <p className="text-lg">
            MBTI通过四个维度来描述个人的行为偏好：
          </p>
          <ul className="space-y-3 pl-6">
            <li className="flex items-start">
              <span className="bg-primary-purple text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">E/I</span>
              <div>
                <strong>精力来源（Extraversion vs Introversion）</strong>：外向的人从外部世界获取能量，而内向的人从内部世界获取能量。
              </div>
            </li>
            <li className="flex items-start">
              <span className="bg-primary-purple text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">S/N</span>
              <div>
                <strong>认知方式（Sensing vs Intuition）</strong>：实感型的人关注现实中的具体细节，而直觉型的人关注抽象的概念和未来的可能性。
              </div>
            </li>
            <li className="flex items-start">
              <span className="bg-primary-purple text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">T/F</span>
              <div>
                <strong>决策方式（Thinking vs Feeling）</strong>：思考型的人基于逻辑和客观分析做出决策，而情感型的人基于个人价值观和他人感受做出决策。
              </div>
            </li>
            <li className="flex items-start">
              <span className="bg-primary-purple text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">J/P</span>
              <div>
                <strong>生活态度（Judging vs Perceiving）</strong>：判断型的人喜欢有计划、有组织的生活方式，而感知型的人喜欢保持灵活性和开放性。
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Test Methodology */}
      <section className="bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-3xl font-playfair font-bold mb-6">测试方法</h2>
        <div className="text-left space-y-4">
          <p className="text-lg">
            我们的MBTI测试基于经典的MBTI理论，采用标准化的问卷形式，包含多个维度的问题，以确保测试结果的准确性和可靠性。
          </p>
          <h3 className="text-xl font-playfair font-bold mb-3">测试流程</h3>
          <ol className="space-y-3 pl-6 list-decimal">
            <li>回答约60-80个选择题，每个问题有5个选项（非常不同意、不同意、中立、同意、非常同意）</li>
            <li>系统根据你的回答计算每个维度的得分</li>
            <li>根据得分确定你的性格类型（4个字母的组合）</li>
            <li>生成详细的性格分析报告，包括你的优势、潜在发展领域、职业建议等</li>
          </ol>
          <h3 className="text-xl font-playfair font-bold mb-3">测试可靠性</h3>
          <p className="text-lg">
            我们的测试采用了以下措施来确保结果的可靠性：
          </p>
          <ul className="space-y-3 pl-6 list-disc">
            <li>使用经过验证的问题库</li>
            <li>采用标准化的 scoring 方法</li>
            <li>提供详细的结果解释</li>
            <li>建议在不同时间重复测试以确认结果的一致性</li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-3xl font-playfair font-bold mb-6">常见问题</h2>
        <div className="text-left space-y-6">
          <div className="border-b border-gray-200 pb-4">
            <h3 className="text-xl font-playfair font-bold mb-2">MBTI测试的准确性如何？</h3>
            <p className="text-gray-700">
              MBTI测试是一种自我报告式的人格评估工具，其准确性取决于测试者回答的真实性和一致性。研究表明，MBTI测试在适当使用的情况下具有良好的可靠性和有效性，但它不应被视为对人格的绝对定义，而应作为自我探索的工具。
            </p>
          </div>
          <div className="border-b border-gray-200 pb-4">
            <h3 className="text-xl font-playfair font-bold mb-2">我的性格类型会改变吗？</h3>
            <p className="text-gray-700">
              虽然MBTI认为性格类型是相对稳定的，但个人的行为和偏好可能会随着生活经历、年龄增长和环境变化而有所调整。因此，建议定期重新测试以了解自己的性格发展。
            </p>
          </div>
          <div className="border-b border-gray-200 pb-4">
            <h3 className="text-xl font-playfair font-bold mb-2">MBTI测试有什么应用价值？</h3>
            <div className="text-gray-700">
              MBTI测试可以帮助个人：
              <ul className="pl-6 list-disc mt-2 space-y-1">
                <li>更好地了解自己的优势和潜在发展领域</li>
                <li>改善人际关系和沟通技巧</li>
                <li>做出更符合自己性格的职业选择</li>
                <li>提高团队协作效率</li>
                <li>促进个人成长和自我认知</li>
              </ul>
            </div>
          </div>
          <div className="border-b border-gray-200 pb-4">
            <h3 className="text-xl font-playfair font-bold mb-2">如何解读测试结果？</h3>
            <p className="text-gray-700">
              测试结果会显示你的性格类型（4个字母的组合），以及每个维度的得分。我们的报告提供了详细的解释，包括你的性格特点、优势、潜在挑战、适合的职业等。重要的是记住，没有所谓的"好"或"坏"的性格类型，每个类型都有其独特的价值和贡献。
            </p>
          </div>
          <div>
            <h3 className="text-xl font-playfair font-bold mb-2">测试需要多长时间？</h3>
            <p className="text-gray-700">
              完成测试通常需要15-20分钟，具体时间取决于你的回答速度。建议在安静、不受干扰的环境中完成测试，以确保回答的准确性。
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 p-8 rounded-xl text-center">
        <h2 className="text-3xl font-playfair font-bold mb-6">准备好了解你的性格类型了吗？</h2>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          立即开始测试，获得详细的性格分析报告，发现你的潜力和优势
        </p>
        <a href="/test">
          <button className="bg-primary-purple text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-primary-purple/90 transition-colors shadow-lg">
            开始测试
          </button>
        </a>
      </section>
    </div>
  )
}

export default AboutPage