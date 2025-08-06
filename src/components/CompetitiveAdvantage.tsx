import React from 'react';
import { X, Check, Star } from 'lucide-react';

const CompetitiveAdvantage = () => {
  const comparisons = [
    {
      category: "일반 선크림",
      problems: ["더위 해결 불가", "끈적한 사용감", "무거운 텍스처"],
      ourSolution: "자외선 차단 + 냉감 효과",
      icon: "🧴"
    },
    {
      category: "쿨링젤",
      problems: ["끈적임과 잔여감", "강한 냄새", "자극감"],
      ourSolution: "무향, 쾌속 건조, 로션 느낌",
      icon: "🧊"
    },
    {
      category: "쿨링 스프레이",
      problems: ["휘발성으로 짧은 지속력", "액체 흘림", "불균등 도포"],
      ourSolution: "피부 밀착 지속 냉감",
      icon: "💨"
    },
    {
      category: "미니선풍기",
      problems: ["휴대 불편", "손 사용 필요", "배터리 의존"],
      ourSolution: "손 없이 빠르게 도포",
      icon: "🌀"
    }
  ];

  const advantages = [
    {
      title: "이중 기능성",
      description: "SPF 50 자외선 차단 + 멘톨 쿨링을 한 번에",
      icon: <Star className="h-6 w-6 text-yellow-500" />
    },
    {
      title: "뛰어난 사용감",
      description: "무색, 무취, 끈적이지 않는 워터리 제형",
      icon: <Star className="h-6 w-6 text-cyan-500" />
    },
    {
      title: "즉시 효과",
      description: "바르는 순간 느껴지는 시원함, 빠른 흡수",
      icon: <Star className="h-6 w-6 text-green-500" />
    },
    {
      title: "휴대 편의성",
      description: "소형 튜브로 언제 어디서나 간편하게",
      icon: <Star className="h-6 w-6 text-purple-500" />
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            기존 제품들과 완전히 다릅니다
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            시중의 모든 쿨링 제품들의 단점을 해결한<br />
            혁신적인 멘톨 쿨링 선크림을 경험해보세요
          </p>
        </div>

        {/* Comparison Table */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            경쟁 제품 비교 분석
          </h3>
          
          <div className="overflow-x-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 min-w-full">
              {comparisons.map((item, index) => (
                <div key={index} className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300">
                  <div className="text-center mb-6">
                    <div className="text-4xl mb-3">{item.icon}</div>
                    <h4 className="text-lg font-semibold text-gray-800">{item.category}</h4>
                  </div>
                  
                  <div className="mb-6">
                    <h5 className="text-sm font-medium text-red-600 mb-3 flex items-center">
                      <X className="h-4 w-4 mr-1" />
                      기존 제품의 문제점
                    </h5>
                    <ul className="space-y-2">
                      {item.problems.map((problem, problemIndex) => (
                        <li key={problemIndex} className="text-sm text-gray-600 flex items-start">
                          <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                          {problem}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-gradient-to-r from-cyan-50 to-teal-50 p-4 rounded-lg border-l-4 border-cyan-400">
                    <h5 className="text-sm font-medium text-green-600 mb-2 flex items-center">
                      <Check className="h-4 w-4 mr-1" />
                      우리의 해결책
                    </h5>
                    <p className="text-sm text-gray-700 font-medium">{item.ourSolution}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Our Advantages */}
        <div className="bg-gradient-to-br from-cyan-50 via-teal-50 to-blue-50 rounded-3xl p-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-12 text-center">
            우리만의 차별화된 장점
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <div key={index} className="text-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  {advantage.icon}
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">
                  {advantage.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {advantage.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-cyan-600 to-teal-600 text-white p-8 rounded-2xl inline-block">
            <h3 className="text-2xl font-bold mb-4">
              🎯 결론: 완벽한 올인원 솔루션
            </h3>
            <p className="text-lg opacity-90 mb-6 max-w-2xl">
              여러 제품을 따로 사용할 필요 없이<br />
              멘톨 쿨링 선크림 하나로 모든 문제를 해결하세요
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-white/20 px-4 py-2 rounded-full">자외선 차단</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">즉시 쿨링</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">깔끔한 사용감</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">휴대 편의성</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompetitiveAdvantage;