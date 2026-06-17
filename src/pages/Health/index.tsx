import { useState } from 'react';
import Layout from '../../components/Layout';
import DataCard from '../../components/DataCard';
import Tabs from '../../components/Tabs';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import { useAppStore } from '../../store';
import { Heart, Stethoscope, Syringe, Activity, Plus, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { generateTemperatureData } from '../../data/mockData';

const tabs = [
  { key: 'checkup', label: '体检记录', icon: <Stethoscope size={16} /> },
  { key: 'treatment', label: '诊疗记录', icon: <Activity size={16} /> },
  { key: 'vaccination', label: '疫苗接种', icon: <Syringe size={16} /> },
];

export default function Health() {
  const { healthRecords, animals } = useAppStore();
  const [activeTab, setActiveTab] = useState('checkup');
  const tempData = generateTemperatureData(3);

  const typeLabels: Record<string, string> = {
    checkup: '体检',
    treatment: '诊疗',
    vaccination: '疫苗',
    surgery: '手术',
    quarantine: '检疫',
  };

  const renderCheckupTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">体温趋势</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={tempData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="time" stroke="#6b7280" fontSize={11} />
                <YAxis stroke="#6b7280" fontSize={12} domain={[35, 40]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }}
                />
                <Line type="monotone" dataKey="温度" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444', r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">健康预警</h3>
          <div className="space-y-3">
            {healthRecords.filter(r => r.status === 'in-progress' || r.status === 'follow-up').map((record) => {
              const animal = animals.find(a => a.id === record.animalId);
              return (
                <div key={record.id} className="flex items-center gap-4 p-4 bg-amber-50 rounded-xl border border-amber-100">
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                    <img src={animal?.photoUrl} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-gray-800">{animal?.name}</p>
                      <StatusBadge status={animal?.status || 'healthy'} />
                    </div>
                    <p className="text-sm text-gray-500">{record.diagnosis}</p>
                    <p className="text-xs text-gray-400 mt-1">兽医：{record.veterinarian} · {record.date}</p>
                  </div>
                  <AlertTriangle className="text-amber-500 flex-shrink-0" size={24} />
                </div>
              );
            })}
            {healthRecords.filter(r => r.status === 'in-progress' || r.status === 'follow-up').length === 0 && (
              <div className="text-center py-8 text-gray-400">
                <CheckCircle size={48} className="mx-auto mb-2 text-emerald-500" />
                <p>暂无健康预警</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">体检记录列表</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors">
            <Plus size={16} />
            新增体检
          </button>
        </div>
        <DataTable
          columns={[
            { key: 'animal', title: '动物', render: (row: any) => (
              <div className="flex items-center gap-3">
                <img src={row.animalPhoto} alt="" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-medium text-gray-800">{row.animalName}</p>
                  <p className="text-xs text-gray-500">{row.species}</p>
                </div>
              </div>
            ) },
            { key: 'date', title: '体检日期' },
            { key: 'veterinarian', title: '兽医' },
            { key: 'temperature', title: '体温(℃)', align: 'center' },
            { key: 'heartRate', title: '心率(次/分)', align: 'center' },
            { key: 'weight', title: '体重(kg)', align: 'center' },
            { key: 'diagnosis', title: '诊断结果' },
            { key: 'status', title: '状态', render: (row: any) => <StatusBadge status={row.status} /> },
          ]}
          data={healthRecords.filter(r => r.type === 'checkup').map((record) => {
            const animal = animals.find(a => a.id === record.animalId);
            return {
              id: record.id,
              animalName: animal?.name || '-',
              animalPhoto: animal?.photoUrl || '',
              species: animal?.commonName || '-',
              date: record.date,
              veterinarian: record.veterinarian,
              temperature: record.temperature || '-',
              heartRate: record.heartRate || '-',
              weight: record.weight || '-',
              diagnosis: record.diagnosis,
              status: record.status,
            };
          })}
          rowKey="id"
          pagination={false}
        />
      </div>
    </div>
  );

  const renderTreatmentTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">诊疗时间线</h3>
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />
          {healthRecords.filter(r => r.type === 'treatment').map((record, idx) => {
            const animal = animals.find(a => a.id === record.animalId);
            return (
              <div key={record.id} className="relative pl-16 pb-8 last:pb-0">
                <div className={`absolute left-4 w-5 h-5 rounded-full border-4 border-white ${
                  record.status === 'completed' ? 'bg-emerald-500' :
                  record.status === 'in-progress' ? 'bg-amber-500' : 'bg-gray-400'
                }`} />
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <img src={animal?.photoUrl} alt="" className="w-12 h-12 rounded-lg object-cover" />
                      <div>
                        <p className="font-semibold text-gray-800">{animal?.name}</p>
                        <p className="text-sm text-gray-500">{record.date} · {record.veterinarian}</p>
                      </div>
                    </div>
                    <StatusBadge status={record.status} />
                  </div>
                  <div className="bg-white rounded-lg p-3 mb-3">
                    <p className="text-sm font-medium text-gray-700 mb-1">症状：</p>
                    <p className="text-sm text-gray-600">{record.symptoms}</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 mb-3">
                    <p className="text-sm font-medium text-gray-700 mb-1">诊断：</p>
                    <p className="text-sm text-gray-600">{record.diagnosis}</p>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <p className="text-sm font-medium text-gray-700 mb-1">治疗方案：</p>
                    <p className="text-sm text-gray-600">{record.treatment}</p>
                    {record.medications && record.medications.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {record.medications.map((med, midx) => (
                          <span key={midx} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs">
                            {med.name} {med.dosage} × {med.duration}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  {record.followUpDate && (
                    <div className="mt-3 flex items-center gap-2 text-sm text-amber-600">
                      <Clock size={14} />
                      <span>复查日期：{record.followUpDate}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderVaccinationTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">疫苗接种记录</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors">
            <Plus size={16} />
            新增接种
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="bg-emerald-50 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-emerald-600">28</p>
            <p className="text-sm text-emerald-700">已接种</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-amber-600">5</p>
            <p className="text-sm text-amber-700">待接种</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-blue-600">98%</p>
            <p className="text-sm text-blue-700">接种率</p>
          </div>
        </div>

        <DataTable
          columns={[
            { key: 'animal', title: '动物', render: (row: any) => (
              <div className="flex items-center gap-3">
                <img src={row.animalPhoto} alt="" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-medium text-gray-800">{row.animalName}</p>
                  <p className="text-xs text-gray-500">{row.species}</p>
                </div>
              </div>
            ) },
            { key: 'vaccine', title: '疫苗名称', render: (row: any) => (
              <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                {row.diagnosis}
              </span>
            ) },
            { key: 'date', title: '接种日期' },
            { key: 'veterinarian', title: '接种兽医' },
            { key: 'nextDate', title: '下次接种', render: (row: any) => (
              <span className="text-amber-600 font-medium">{row.followUpDate || '-'}</span>
            ) },
            { key: 'status', title: '状态', render: (row: any) => <StatusBadge status={row.status} /> },
          ]}
          data={healthRecords.filter(r => r.type === 'vaccination').map((record) => {
            const animal = animals.find(a => a.id === record.animalId);
            return {
              id: record.id,
              animalName: animal?.name || '-',
              animalPhoto: animal?.photoUrl || '',
              species: animal?.commonName || '-',
              diagnosis: record.diagnosis,
              date: record.date,
              veterinarian: record.veterinarian,
              followUpDate: record.followUpDate,
              status: record.status,
            };
          })}
          rowKey="id"
          pagination={false}
        />
      </div>
    </div>
  );

  return (
    <Layout title="健康监测" subtitle="管理动物体检、诊疗和疫苗接种记录">
      <div className="space-y-6">
        <div className="grid grid-cols-4 gap-6">
          <DataCard title="健康个体" value={animals.filter(a => a.status === 'healthy').length} icon={CheckCircle} color="emerald" />
          <DataCard title="治疗中" value={animals.filter(a => a.status === 'sick').length} icon={Activity} color="amber" trend={{ value: 2, isPositive: false }} />
          <DataCard title="体检次数" value={healthRecords.filter(r => r.type === 'checkup').length} icon={Stethoscope} color="blue" />
          <DataCard title="疫苗接种" value={healthRecords.filter(r => r.type === 'vaccination').length} icon={Syringe} color="purple" />
        </div>

        <Tabs tabs={tabs} activeKey={activeTab} onChange={setActiveTab} />

        {activeTab === 'checkup' && renderCheckupTab()}
        {activeTab === 'treatment' && renderTreatmentTab()}
        {activeTab === 'vaccination' && renderVaccinationTab()}
      </div>
    </Layout>
  );
}
