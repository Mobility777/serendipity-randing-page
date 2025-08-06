import React from 'react';
import { Beaker, Microscope, TestTube, CheckCircle, Clock, Target } from 'lucide-react';

const DevelopmentProcess = () => {
  const developmentSteps = [
    {
      step: "01",
      title: "성분 연구 및 배합",
      description: "멘톨과 자외선 차단 성분의 최적 비율 연구",
      icon: <Beaker className="h-8 w-8 text-cyan-600" />,
      details: ["멘톨 0.5% 최적 농도 도출", "SPF 50 차단 효과 확인", "피부 자극성 최소화 연구"]
    },
    {
      step: "02", 
      title: "시제품 제작",
      description: "실제 샘플 제작 및 제형 최적화",
      icon: <TestTube className="h-8 w-8 text-teal-600" />,
      details: ["워터리 제형 개발", "끈적임 없는 텍스처 구현", "빠른 흡수력 테스트"]
    },
    {
      step: "03",
      title: "효과 검증",
      description: "쿨링 효과 및 자외선 차단 성능 테스트",
      icon: <Microscope className="h-8 w-8 text-blue-600" />,
      details: ["온도 변화 측정", "지속력 테스트", "사용감 평가"]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-cyan-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-cyan-100 p-4 rounded-full">
              <Beaker className="h-12 w-12 text-cyan-600" />
            </div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            실제 제품 개발 과정
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            단순한 아이디어가 아닌, 실제 연구와 개발을 통해<br />
            검증된 멘톨 쿨링 선크림을 만들었습니다
          </p>
        </div>

        {/* Development Timeline */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="grid lg:grid-cols-3 gap-8">
            {developmentSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                  <div className="flex items-center mb-6">
                    <div className="bg-gradient-to-r from-cyan-500 to-teal-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mr-4">
                      {step.step}
                    </div>
                    <div className="bg-gray-50 p-3 rounded-full">
                      {step.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {step.description}
                  </p>
                  
                  <ul className="space-y-2">
                    {step.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-center text-sm text-gray-700">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Connection Line */}
                {index < developmentSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-cyan-300 to-teal-300 transform -translate-y-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Product Images Section */}
        <div className="bg-white rounded-3xl p-12 shadow-xl">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            실제 제작된 샘플 제품
          </h3>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-gradient-to-br from-cyan-100 to-teal-100 rounded-2xl p-8 mb-6">
                <img 
                  src="/이유빈_20250804_231716_1.jpg" 
                  alt="멘톨 쿨링 선크림 샘플 제작 과정" 
                  className="w-full h-64 object-cover rounded-xl shadow-lg"
                />
              </div>
              <h4 className="text-xl font-semibold text-gray-800 mb-3">
                🧪 샘플 제작 과정
              </h4>
              <p className="text-gray-600 leading-relaxed">
                실제 연구실에서 멘톨과 자외선 차단 성분을 배합하여 
                최적의 제형을 개발하는 과정입니다. 여러 차례의 테스트를 
                통해 완벽한 쿨링 효과와 자외선 차단 기능을 구현했습니다.
              </p>
            </div>
            
            <div>
              <div className="bg-gradient-to-br from-teal-100 to-blue-100 rounded-2xl p-8 mb-6">
                <img 
                  src="/이유빈_20250804_231716_2.jpg" 
                  alt="완성된 멘톨 쿨링 선크림 제품" 
                  className="w-full h-64 object-cover rounded-xl shadow-lg"
                />
              </div>
              <h4 className="text-xl font-semibold text-gray-800 mb-3">
                ✨ 완성된 제품
              </h4>
              <p className="text-gray-600 leading-relaxed">
                최종 완성된 멘톨 쿨링 선크림입니다. 워터리한 제형으로 
                끈적이지 않으면서도 강력한 쿨링 효과와 SPF 50의 
                자외선 차단 기능을 동시에 제공합니다.
              </p>
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="mt-16 bg-gradient-to-r from-cyan-600 to-teal-600 text-white rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">🔬 기술적 검증 결과</h3>
            <p className="text-cyan-100">
              실제 테스트를 통해 검증된 제품 성능
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8" />
              </div>
              <div className="text-2xl font-bold mb-2">SPF 50</div>
              <div className="text-sm text-cyan-100">자외선 차단 지수</div>
            </div>
            
            <div className="text-center">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8" />
              </div>
              <div className="text-2xl font-bold mb-2">3-5°C</div>
              <div className="text-sm text-cyan-100">즉시 온도 하강</div>
            </div>
            
            <div className="text-center">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8" />
              </div>
              <div className="text-2xl font-bold mb-2">0.5%</div>
              <div className="text-sm text-cyan-100">최적 멘톨 농도</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevelopmentProcess;