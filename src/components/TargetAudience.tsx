import React from 'react';
import { Truck, GraduationCap, HardHat, Briefcase } from 'lucide-react';

const TargetAudience = () => {
  const personas = [
    {
      icon: <HardHat className="h-12 w-12 text-orange-500" />,
      title: "실외직 종사자",
      jobs: ["배달원", "교통경찰", "건설노동자", "조경업체"],
      painPoints: [
        "장시간 자외선 노출로 인한 피부 손상",
        "높은 체온과 땀으로 인한 불쾌감",
        "기존 선크림의 끈적함과 불편함"
      ],
      needs: [
        "빠르게 피부를 식히는 제품",
        "끈적이지 않는 쾌적한 사용감",
        "강력한 자외선 차단 효과"
      ],
      bgColor: "from-orange-50 to-red-50",
      borderColor: "border-orange-200"
    },
    {
      icon: <GraduationCap className="h-12 w-12 text-blue-500" />,
      title: "활동적인 대학생 & 직장인",
      jobs: ["대학생", "도보 출퇴근 직장인", "야외활동 애호가"],
      painPoints: [
        "등/목/팔에 차는 땀과 열감",
        "대중교통과 도보 이동 시 더위",
        "휴대하기 불편한 쿨링 제품들"
      ],
      needs: [
        "화장처럼 간편하게 바를 수 있는 제품",
        "가벼운 휴대성과 빠른 효과",
        "냄새나 잔여감 없는 깔끔함"
      ],
      bgColor: "from-blue-50 to-cyan-50",
      borderColor: "border-blue-200"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            이런 분들을 위한 제품입니다
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            여름철 야외활동이 많거나 더위로 고생하는 모든 분들께<br />
            시원함과 자외선 보호를 동시에 선사합니다
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {personas.map((persona, index) => (
            <div 
              key={index}
              className={`bg-gradient-to-br ${persona.bgColor} p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border ${persona.borderColor}`}
            >
              <div className="flex items-center mb-6">
                <div className="bg-white p-4 rounded-full shadow-md mr-4">
                  {persona.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800">
                  {persona.title}
                </h3>
              </div>

              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-700 mb-3 flex items-center">
                  <Briefcase className="h-5 w-5 mr-2" />
                  대표 직업군
                </h4>
                <div className="flex flex-wrap gap-2">
                  {persona.jobs.map((job, jobIndex) => (
                    <span 
                      key={jobIndex}
                      className="bg-white px-3 py-1 rounded-full text-sm font-medium text-gray-700 shadow-sm"
                    >
                      {job}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold text-red-600 mb-3">
                    😰 페인포인트
                  </h4>
                  <ul className="space-y-2">
                    {persona.painPoints.map((point, pointIndex) => (
                      <li key={pointIndex} className="flex items-start text-sm text-gray-700">
                        <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-green-600 mb-3">
                    ✨ 니즈
                  </h4>
                  <ul className="space-y-2">
                    {persona.needs.map((need, needIndex) => (
                      <li key={needIndex} className="flex items-start text-sm text-gray-700">
                        <div className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        {need}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-cyan-500 to-teal-600 text-white p-8 rounded-2xl text-center">
          <h3 className="text-2xl font-bold mb-4">
            두 그룹 모두의 니즈를 완벽하게 해결
          </h3>
          <p className="text-lg opacity-90 mb-6">
            멘톨 쿨링 선크림은 실외 작업자의 강력한 보호 니즈와<br />
            젊은 세대의 편의성 니즈를 모두 만족시킵니다
          </p>
          <div className="flex justify-center space-x-8 text-sm">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-300 rounded-full mr-2"></div>
              강력한 자외선 차단
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-cyan-300 rounded-full mr-2"></div>
              즉시 쿨링 효과
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-300 rounded-full mr-2"></div>
              편리한 휴대성
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;