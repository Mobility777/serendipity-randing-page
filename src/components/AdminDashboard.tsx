import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Calendar, Phone, Mail, MapPin, Briefcase, MessageCircle, Download, Filter, Search } from 'lucide-react';

interface Application {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  occupation: string;
  age: string;
  applicationType: 'experience' | 'sample';
  message: string;
  submittedAt: string;
  status: 'pending' | 'contacted' | 'completed';
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState<Application[]>([]);
  const [filteredApplications, setFilteredApplications] = useState<Application[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'experience' | 'sample'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'contacted' | 'completed'>('all');

  useEffect(() => {
    const storedApplications = JSON.parse(localStorage.getItem('applications') || '[]');
    setApplications(storedApplications);
    setFilteredApplications(storedApplications);
  }, []);

  useEffect(() => {
    let filtered = applications;

    // 검색 필터
    if (searchTerm) {
      filtered = filtered.filter(app => 
        app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.phone.includes(searchTerm)
      );
    }

    // 타입 필터
    if (filterType !== 'all') {
      filtered = filtered.filter(app => app.applicationType === filterType);
    }

    // 상태 필터
    if (filterStatus !== 'all') {
      filtered = filtered.filter(app => app.status === filterStatus);
    }

    setFilteredApplications(filtered);
  }, [applications, searchTerm, filterType, filterStatus]);

  const updateApplicationStatus = (id: string, newStatus: Application['status']) => {
    const updatedApplications = applications.map(app =>
      app.id === id ? { ...app, status: newStatus } : app
    );
    setApplications(updatedApplications);
    localStorage.setItem('applications', JSON.stringify(updatedApplications));
  };

  const exportToCSV = () => {
    const headers = ['이름', '연락처', '이메일', '주소', '직업', '연령대', '신청타입', '메시지', '신청일시', '상태'];
    const csvContent = [
      headers.join(','),
      ...filteredApplications.map(app => [
        app.name,
        app.phone,
        app.email,
        app.address,
        app.occupation,
        app.age,
        app.applicationType === 'sample' ? '무료샘플' : '제품체험',
        `"${app.message.replace(/"/g, '""')}"`,
        new Date(app.submittedAt).toLocaleString('ko-KR'),
        app.status === 'pending' ? '대기중' : app.status === 'contacted' ? '연락완료' : '처리완료'
      ].join(','))
    ].join('\n');

    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `신청목록_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusColor = (status: Application['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'contacted': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: Application['status']) => {
    switch (status) {
      case 'pending': return '대기중';
      case 'contacted': return '연락완료';
      case 'completed': return '처리완료';
      default: return '알 수 없음';
    }
  };

  const stats = {
    total: applications.length,
    experience: applications.filter(app => app.applicationType === 'experience').length,
    sample: applications.filter(app => app.applicationType === 'sample').length,
    pending: applications.filter(app => app.status === 'pending').length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button
                onClick={() => navigate('/')}
                className="flex items-center text-gray-600 hover:text-cyan-600 transition-colors mr-6"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                홈으로 돌아가기
              </button>
              <h1 className="text-2xl font-bold text-gray-800">관리자 대시보드</h1>
            </div>
            <button
              onClick={exportToCSV}
              className="flex items-center bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700 transition-colors"
            >
              <Download className="h-4 w-4 mr-2" />
              CSV 내보내기
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-cyan-600 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-800">{stats.total}</div>
                <div className="text-sm text-gray-600">총 신청</div>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-800">{stats.experience}</div>
                <div className="text-sm text-gray-600">제품 체험</div>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center">
              <MessageCircle className="h-8 w-8 text-teal-600 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-800">{stats.sample}</div>
                <div className="text-sm text-gray-600">무료 샘플</div>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center">
              <Filter className="h-8 w-8 text-yellow-600 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-800">{stats.pending}</div>
                <div className="text-sm text-gray-600">대기중</div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">검색</label>
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="이름, 이메일, 연락처 검색"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">신청 타입</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              >
                <option value="all">전체</option>
                <option value="experience">제품 체험</option>
                <option value="sample">무료 샘플</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">처리 상태</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              >
                <option value="all">전체</option>
                <option value="pending">대기중</option>
                <option value="contacted">연락완료</option>
                <option value="completed">처리완료</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilterType('all');
                  setFilterStatus('all');
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                필터 초기화
              </button>
            </div>
          </div>
        </div>

        {/* Applications List */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">
              신청 목록 ({filteredApplications.length}건)
            </h2>
          </div>
          
          {filteredApplications.length === 0 ? (
            <div className="p-12 text-center">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">신청 내역이 없습니다.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">신청자</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">연락처</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">신청타입</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">신청일시</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">상태</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">액션</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredApplications.map((application) => (
                    <tr key={application.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{application.name}</div>
                          <div className="text-sm text-gray-500 flex items-center">
                            <Briefcase className="h-3 w-3 mr-1" />
                            {application.occupation || '미입력'} • {application.age || '미입력'}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 flex items-center mb-1">
                          <Phone className="h-3 w-3 mr-1" />
                          {application.phone}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center">
                          <Mail className="h-3 w-3 mr-1" />
                          {application.email}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          application.applicationType === 'sample' 
                            ? 'bg-teal-100 text-teal-800' 
                            : 'bg-cyan-100 text-cyan-800'
                        }`}>
                          {application.applicationType === 'sample' ? '무료 샘플' : '제품 체험'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(application.submittedAt).toLocaleString('ko-KR')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(application.status)}`}>
                          {getStatusText(application.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <select
                          value={application.status}
                          onChange={(e) => updateApplicationStatus(application.id, e.target.value as Application['status'])}
                          className="text-sm border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        >
                          <option value="pending">대기중</option>
                          <option value="contacted">연락완료</option>
                          <option value="completed">처리완료</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Detailed View Modal would go here if needed */}
      </div>
    </div>
  );
};

export default AdminDashboard;