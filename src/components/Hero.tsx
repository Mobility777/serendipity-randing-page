import React from 'react';
import { Sun, Snowflake, Shield, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-sky-400 via-cyan-500 to-teal-600 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 right-20 w-48 h-48 bg-white/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-teal-300/20 rounded-full blur-lg animate-bounce"></div>
      </div>

      <div className="relative container mx-auto px-6 py-20 flex flex-col lg:flex-row items-center min-h-screen">
        {/* Left Content */}
        <div className="lg:w-1/2 text-white mb-12 lg:mb-0">
          <div className="flex items-center mb-6 space-x-2">
            <Sun className="h-8 w-8 text-yellow-300 animate-spin" />
            <Snowflake className="h-8 w-8 text-cyan-200 animate-pulse" />
            <span className="text-lg font-medium bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
              이중 기능성 제품
            </span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            더위를 식히고
            <span className="block bg-gradient-to-r from-cyan-200 to-teal-200 bg-clip-text text-transparent">
              자외선을rtyukilo 차단하다
            </span>
          </h1>
          
          <p className="text-xl lg:text-2xl mb-8 text-cyan-100 leading-relaxed">
            바르는 순간 시원함이 퍼지는 멘톨 쿨링 선크림으로<br />
            여름철 뜨거운 햇살과 피부 열감을 동시에 해결하세요
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button 
              onClick={() => window.location.href = '/apply/experience'}
              className="bg-white text-cyan-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-cyan-50 transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              제품 체험하기
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-cyan-600 transition-all duration-300">
              더 알아보기
            </button>
          </div>
          
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <Shield className="h-6 w-6 text-yellow-300" />
              <span className="text-lg font-medium">SPF 50 차단</span>
            </div>
            <div className="flex items-center space-x-2">
              <Snowflake className="h-6 w-6 text-cyan-200" />
              <span className="text-lg font-medium">즉시 냉감</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="h-6 w-6 text-green-300" />
              <span className="text-lg font-medium">빠른 흡수</span>
            </div>
          </div>
        </div>

        {/* Right Content - Product Visualization */}
        <div className="lg:w-1/2 flex justify-center">
          <div className="relative">
            <div className="w-80 h-96 bg-gradient-to-b from-white/20 to-white/10 rounded-3xl backdrop-blur-sm border border-white/20 shadow-2xl transform rotate-12 hover:rotate-6 transition-transform duration-500">
              <div className="absolute inset-4 bg-gradient-to-b from-cyan-100 to-teal-100 rounded-2xl flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-teal-500 rounded-full mb-4 flex items-center justify-center">
                  <Snowflake className="h-8 w-8 text-white animate-spin" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">쿨링 선크림</h3>
                <p className="text-gray-600 text-center px-4">멘톨 성분이 피부에 즉시 시원함을 선사합니다</p>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-8 -left-8 w-16 h-16 bg-yellow-300/80 rounded-full flex items-center justify-center animate-bounce">
              <Sun className="h-8 w-8 text-yellow-800" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-cyan-300/80 rounded-full flex items-center justify-center animate-pulse">
              <Snowflake className="h-6 w-6 text-cyan-800" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;