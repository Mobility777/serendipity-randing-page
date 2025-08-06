import React from 'react';
import { ArrowRight, Phone, Mail, MessageCircle, Snowflake, Shield } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-cyan-600 via-teal-600 to-blue-700 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/5 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-white/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-cyan-300/10 rounded-full blur-lg animate-bounce"></div>
      </div>

      <div className="container mx-auto px-6 relative">
        <div className="text-center text-white mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
              <Snowflake className="h-12 w-12 animate-spin" />
            </div>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            시원함과 보호를
            <span className="block bg-gradient-to-r from-cyan-200 to-white bg-clip-text text-transparent">
              지금 바로 경험하세요
            </span>
          </h2>
          
          <p className="text-xl lg:text-2xl mb-12 text-cyan-100 max-w-3xl mx-auto leading-relaxed">
            멘톨 쿨링 선크림으로 여름철 더위와 자외선을<br />
            동시에 해결하는 혁신을 만나보세요
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
              <Shield className="h-12 w-12 text-yellow-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">SPF 50 보호</h3>
              <p className="text-cyan-100 text-sm">강력한 자외선 차단 효과</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
              <Snowflake className="h-12 w-12 text-cyan-200 mx-auto mb-4 animate-pulse" />
              <h3 className="text-xl font-semibold mb-2">즉시 쿨링</h3>
              <p className="text-cyan-100 text-sm">바르는 순간 느껴지는 시원함</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
              <ArrowRight className="h-12 w-12 text-green-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">빠른 흡수</h3>
              <p className="text-cyan-100 text-sm">끈적이지 않는 쾌적함</p>
            </div>
          </div>
        </div>

        {/* Contact Methods */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            제품 문의 및 주문하기
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <button className="bg-white text-gray-800 p-6 rounded-2xl hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-xl group">
              <Phone className="h-8 w-8 text-cyan-600 mx-auto mb-3 group-hover:animate-bounce" />
              <h4 className="font-semibold mb-2">전화 상담</h4>
              <p className="text-sm text-gray-600 mb-3">전문 상담사와 직접 통화</p>
              <p className="font-bold text-cyan-600">1588-0000</p>
            </button>

            <button className="bg-white text-gray-800 p-6 rounded-2xl hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-xl group">
              <MessageCircle className="h-8 w-8 text-green-600 mx-auto mb-3 group-hover:animate-bounce" />
              <h4 className="font-semibold mb-2">카카오톡 상담</h4>
              <p className="text-sm text-gray-600 mb-3">간편한 채팅 상담</p>
              <p className="font-bold text-green-600">@쿨링선크림</p>
            </button>

            <button className="bg-white text-gray-800 p-6 rounded-2xl hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-xl group">
              <Mail className="h-8 w-8 text-blue-600 mx-auto mb-3 group-hover:animate-bounce" />
              <h4 className="font-semibold mb-2">이메일 문의</h4>
              <p className="text-sm text-gray-600 mb-3">자세한 자료 요청</p>
              <p className="font-bold text-blue-600">info@coolsun.com</p>
            </button>
          </div>

          {/* Main CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => window.location.href = '/apply/experience'}
              className="bg-white text-cyan-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-cyan-50 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center group"
            >
              제품 체험 신청하기
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button 
              onClick={() => window.location.href = '/apply/sample'}
              className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-cyan-600 transition-all duration-300 flex items-center justify-center"
            >
              무료 샘플 받기
            </button>
          </div>

          <div className="text-center mt-8">
            <p className="text-cyan-100 text-sm">
              * 첫 주문 시 30% 할인 혜택 / 무료배송 / 30일 만족보장
            </p>
          </div>
        </div>

        {/* Final Message */}
        <div className="mt-16 text-center">
          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              💡 지금이 바로 시작할 때입니다
            </h3>
            <p className="text-cyan-100 leading-relaxed">
              더 이상 뜨거운 햇살과 끈적한 선크림 때문에 고생하지 마세요.<br />
              멘톨 쿨링 선크림으로 시원하고 쾌적한 여름을 보내세요!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;