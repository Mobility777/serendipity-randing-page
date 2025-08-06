import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, User, Phone, Mail, MapPin, Calendar, Snowflake, Shield, CheckCircle } from 'lucide-react';

interface FormData {
  name: string;
  phone: string;
  email: string;
  address: string;
  occupation: string;
  age: string;
  applicationType: 'experience' | 'sample';
  message: string;
}

const ApplicationForm = () => {
  const navigate = useNavigate();
  const { type } = useParams<{ type: string }>();
  const applicationType = type === 'sample' ? 'sample' : 'experience';
  
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    address: '',
    occupation: '',
    age: '',
    applicationType,
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // 기존 신청 목록 가져오기
    const existingApplications = JSON.parse(localStorage.getItem('applications') || '[]');
    
    // 새 신청 추가
    const newApplication = {
      ...formData,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString(),
      status: 'pending'
    };

    const updatedApplications = [...existingApplications, newApplication];
    localStorage.setItem('applications', JSON.stringify(updatedApplications));

    // 제출 완료 처리
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const isFormValid = formData.name && formData.phone && formData.email && formData.address;

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-teal-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-2xl w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            신청이 완료되었습니다!
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            {applicationType === 'sample' ? '무료 샘플' : '제품 체험'} 신청이 성공적으로 접수되었습니다.<br />
            빠른 시일 내에 연락드리겠습니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/')}
              className="bg-cyan-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-cyan-700 transition-colors"
            >
              홈으로 돌아가기
            </button>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  name: '',
                  phone: '',
                  email: '',
                  address: '',
                  occupation: '',
                  age: '',
                  applicationType,
                  message: ''
                });
              }}
              className="border-2 border-cyan-600 text-cyan-600 px-8 py-3 rounded-full font-semibold hover:bg-cyan-50 transition-colors"
            >
              추가 신청하기
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-teal-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-gray-600 hover:text-cyan-600 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            홈으로 돌아가기
          </button>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              {applicationType === 'sample' ? (
                <div className="bg-teal-100 p-4 rounded-full">
                  <Snowflake className="h-12 w-12 text-teal-600" />
                </div>
              ) : (
                <div className="bg-cyan-100 p-4 rounded-full">
                  <Shield className="h-12 w-12 text-cyan-600" />
                </div>
              )}
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              {applicationType === 'sample' ? '무료 샘플 신청' : '제품 체험 신청'}
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {applicationType === 'sample' 
                ? '멘톨 쿨링 선크림을 직접 체험해보세요. 무료 샘플을 보내드립니다.'
                : '멘톨 쿨링 선크림의 놀라운 효과를 직접 경험해보세요.'
              }
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">신청 정보 입력</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <User className="h-4 w-4 inline mr-1" />
                      이름 *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                      placeholder="홍길동"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Phone className="h-4 w-4 inline mr-1" />
                      연락처 *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                      placeholder="010-1234-5678"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Mail className="h-4 w-4 inline mr-1" />
                    이메일 *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                    placeholder="example@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="h-4 w-4 inline mr-1" />
                    주소 *
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                    placeholder="서울시 강남구 테헤란로 123"
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">직업</label>
                    <select
                      name="occupation"
                      value={formData.occupation}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                    >
                      <option value="">선택해주세요</option>
                      <option value="delivery">배달원</option>
                      <option value="construction">건설업</option>
                      <option value="police">교통경찰</option>
                      <option value="student">대학생</option>
                      <option value="office">직장인</option>
                      <option value="other">기타</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Calendar className="h-4 w-4 inline mr-1" />
                      연령대
                    </label>
                    <select
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                    >
                      <option value="">선택해주세요</option>
                      <option value="20s">20대</option>
                      <option value="30s">30대</option>
                      <option value="40s">40대</option>
                      <option value="50s">50대</option>
                      <option value="60+">60대 이상</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">추가 메시지</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all resize-none"
                    placeholder="궁금한 점이나 특별한 요청사항이 있으시면 적어주세요."
                  />
                </div>

                <button
                  type="submit"
                  disabled={!isFormValid || isSubmitting}
                  className="w-full bg-gradient-to-r from-cyan-600 to-teal-600 text-white py-4 rounded-lg font-semibold text-lg hover:from-cyan-700 hover:to-teal-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      처리 중...
                    </>
                  ) : (
                    `${applicationType === 'sample' ? '무료 샘플' : '제품 체험'} 신청하기`
                  )}
                </button>
              </form>
            </div>

            {/* Benefits */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {applicationType === 'sample' ? '무료 샘플 혜택' : '제품 체험 혜택'}
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></div>
                    {applicationType === 'sample' ? '5ml 미니 튜브 무료 제공' : '정품 크기 체험 제품 제공'}
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></div>
                    전국 무료배송
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></div>
                    사용법 가이드 포함
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></div>
                    {applicationType === 'sample' ? '정품 구매 시 20% 할인 쿠폰' : '만족하지 않으면 100% 환불'}
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-cyan-100 to-teal-100 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">제품 특징</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <Shield className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                    <div className="text-sm font-medium">SPF 50</div>
                    <div className="text-xs text-gray-600">강력한 자외선 차단</div>
                  </div>
                  <div className="text-center">
                    <Snowflake className="h-8 w-8 text-cyan-600 mx-auto mb-2" />
                    <div className="text-sm font-medium">멘톨 쿨링</div>
                    <div className="text-xs text-gray-600">즉시 시원함</div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
                <h4 className="font-semibold text-gray-800 mb-2">📞 문의사항이 있으신가요?</h4>
                <p className="text-sm text-gray-600 mb-3">
                  제품에 대해 궁금한 점이 있으시면 언제든 연락주세요.
                </p>
                <div className="text-sm">
                  <div className="mb-1">📞 전화: 1588-0000</div>
                  <div>📧 이메일: info@coolsun.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationForm;