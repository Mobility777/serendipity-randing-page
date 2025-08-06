import React from 'react';
import { Star, Quote, User, Truck, GraduationCap, Users } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      quote: "목덜미에 바르면 바로 시원해져요. 출근길에 필수템.",
      author: "김ㅇㅇ",
      occupation: "택배 기사",
      rating: 5,
      icon: <Truck className="h-6 w-6 text-blue-500" />
    },
    {
      id: 2,
      quote: "선풍기보다 편하고 가벼워서 여름에 매일 챙겨요.",
      author: "박ㅇㅇ",
      occupation: "대학생",
      rating: 5,
      icon: <GraduationCap className="h-6 w-6 text-green-500" />
    },
    {
      id: 3,
      quote: "끈적하지도 않고, 땀 흘려도 개운함이 오래 가요.",
      author: "이00",
      occupation: "행사 스태프",
      rating: 5,
      icon: <Users className="h-6 w-6 text-purple-500" />
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-gradient-to-r from-cyan-500 to-teal-500 p-4 rounded-full">
              <Quote className="h-8 w-8 text-white" />
            </div>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            진짜 써본 사람들이
            <span className="block bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">
              이렇게 말해요
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            실제 사용자들의 생생한 후기를 통해<br />
            멘톨 쿨링 선크림의 진짜 효과를 확인해보세요
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              {/* Quote Icon */}
              <div className="flex justify-between items-start mb-6">
                <div className="bg-gradient-to-r from-cyan-100 to-teal-100 p-3 rounded-full">
                  {testimonial.icon}
                </div>
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, index) => (
                    <Star key={index} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>

              {/* Quote */}
              <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center">
                <div className="bg-gradient-to-r from-cyan-500 to-teal-500 p-2 rounded-full mr-4">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-gray-800">{testimonial.author}</div>
                  <div className="text-sm text-gray-500">{testimonial.occupation}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-cyan-600 to-teal-600 rounded-3xl p-8 lg:p-12 text-white">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-2">98%</div>
              <div className="text-cyan-100">만족도</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-2">10,000+</div>
              <div className="text-cyan-100">사용자</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-2">4.9/5</div>
              <div className="text-cyan-100">평점</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold mb-2">95%</div>
              <div className="text-cyan-100">재구매율</div>
            </div>
          </div>
        </div>

        {/* Additional Testimonial */}
        <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-4 rounded-full">
                <Star className="h-8 w-8 text-white" />
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              가장 많이 언급되는 효과
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="bg-cyan-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">❄️</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">즉시 쿨링</h4>
                <p className="text-sm text-gray-600">바르는 순간 느껴지는 시원함</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">🌞</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">자외선 차단</h4>
                <p className="text-sm text-gray-600">SPF 50 강력한 보호</p>
              </div>
              
              <div className="text-center">
                <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">✨</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">끈적이지 않음</h4>
                <p className="text-sm text-gray-600">쾌적한 사용감</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA for Reviews */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 p-8 rounded-2xl border border-cyan-200">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              여러분의 경험도 공유해주세요
            </h3>
            <p className="text-gray-600 mb-6">
              멘톨 쿨링 선크림을 사용해보신 후기를 남겨주시면<br />
              다른 사용자들에게 큰 도움이 됩니다
            </p>
            <button className="bg-gradient-to-r from-cyan-600 to-teal-600 text-white px-8 py-3 rounded-full font-semibold hover:from-cyan-700 hover:to-teal-700 transition-all duration-300 transform hover:scale-105">
              리뷰 작성하기
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials; 