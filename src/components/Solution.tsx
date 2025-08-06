import React from 'react';
import { Sparkles, Shield, Snowflake, Zap, CheckCircle } from 'lucide-react';

const Solution = () => {
  const features = [
    {
      icon: <Shield className="h-8 w-8 text-yellow-500" />,
      title: "SPF 50 자외선 차단",
      description: "PA++ 이상의 강력한 자외선 보호"
    },
    {
      icon: <Snowflake className="h-8 w-8 text-cyan-500" />,
      title: "멘톨 쿨링 효과",
      description: "바르는 순간 느껴지는 시원한 냉감"
    },
    {
      icon: <Zap className="h-8 w-8 text-green-500" />,
      title: "빠른 흡수",
      description: "끈적이지 않는 워터리 제형"
    }
  ];

  const benefits = [
    "무색, 무취로 언제 어디서나 사용 가능",
    "알로에베라, 판테놀 성분으로 피부 진정",
    "나이아신아마이드로 미백 효과까지",
    "소형 튜브로 휴대 간편",
    "목, 팔, 등, 다리 등 전신 사용 가능"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="h-16 w-16 text-cyan-500 animate-pulse" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            완벽한 해답이 여기 있습니다
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            멘톨 쿨링 선크림으로 자외선 차단과 시원함을 동시에 경험하세요
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-8">
              혁신적인 이중 기능성 제품
            </h3>
            
            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-gray-50 p-3 rounded-full flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-800 mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-cyan-50 to-teal-50 p-6 rounded-xl border border-cyan-200">
              <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                추가 혜택
              </h4>
              <ul className="space-y-2">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></div>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-cyan-400 via-teal-500 to-blue-600 rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-1 transition-transform duration-500">
              <div className="bg-white rounded-2xl p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-teal-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Snowflake className="h-10 w-10 text-white animate-spin" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  멘톨 쿨링 선크림
                </h3>
                <p className="text-gray-600 mb-6">
                  바르는 순간 시원함이 퍼지며<br />
                  강력한 자외선 차단까지
                </p>
                <div className="flex justify-center space-x-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-cyan-600">SPF 50</div>
                    <div className="text-sm text-gray-500">자외선 차단</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-teal-600">0.5%</div>
                    <div className="text-sm text-gray-500">멘톨 함량</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating animation elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-300 rounded-full flex items-center justify-center animate-bounce opacity-80">
              <Shield className="h-8 w-8 text-yellow-800" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-cyan-300 rounded-full flex items-center justify-center animate-pulse opacity-80">
              <Snowflake className="h-6 w-6 text-cyan-800 animate-spin" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;