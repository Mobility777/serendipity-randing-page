import React from 'react';
import { Thermometer, Sun, Droplets, Frown } from 'lucide-react';

const Problem = () => {
  const problems = [
    {
      icon: <Thermometer className="h-12 w-12 text-red-500" />,
      title: "피부 과열과 불쾌감",
      description: "장시간 야외 활동 시 체온 상승과 피부 과열로 인한 심각한 불쾌감",
      details: "선풍기나 얼음물 등 물리적 쿨링은 휴대성과 지속성에서 한계"
    },
    {
      icon: <Sun className="h-12 w-12 text-orange-500" />,
      title: "자외선 차단제의 한계",
      description: "기존 선크림은 자외선 차단에만 집중, 피부 열감 해소 기능 없음",
      details: "UV 보호는 되지만 여전히 느끼는 뜨거움과 끈적함"
    },
    {
      icon: <Droplets className="h-12 w-12 text-blue-500" />,
      title: "쿨링 제품의 문제점",
      description: "기존 쿨링 스프레이/젤은 휘발성으로 인해 지속력이 짧음",
      details: "끈적임, 냄새, 자극감 때문에 꺼려지는 경우가 많음"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Frown className="h-16 w-16 text-red-500" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            여름철 야외활동, 이런 고민 있으셨죠?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            뜨거운 햇살 아래에서 일하거나 활동할 때 느끼는 불편함들,<br />
            이제 더 이상 참을 필요가 없습니다.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex justify-center mb-6">
                {problem.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                {problem.title}
              </h3>
              <p className="text-gray-600 mb-4 text-center leading-relaxed">
                {problem.description}
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-500 text-center italic">
                  {problem.details}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-red-50 to-orange-50 p-8 rounded-2xl border-l-4 border-red-400">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-red-100 p-3 rounded-full">
              <Thermometer className="h-8 w-8 text-red-600" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-gray-800 text-center mb-4">
            결국 우리에게 필요한 것은?
          </h3>
          <p className="text-lg text-gray-700 text-center leading-relaxed">
            <strong>자외선 차단</strong>과 <strong>즉시 쿨링</strong>을 동시에 해결하는<br />
            휴대하기 쉽고, 끈적이지 않으며, 지속력 있는 제품
          </p>
        </div>
      </div>
    </section>
  );
};

export default Problem;