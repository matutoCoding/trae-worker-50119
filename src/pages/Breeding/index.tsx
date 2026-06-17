import { useState } from 'react';
import Layout from '../../components/Layout';
import DataCard from '../../components/DataCard';
import Tabs from '../../components/Tabs';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import { useAppStore } from '../../store';
import { Baby, Heart, Users, Calendar, Plus, Clock, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Legend } from 'recharts';

const tabs = [
  { key: 'estrus', label: '发情配种', icon: <Heart size={16} /> },
  { key: 'pregnancy', label: '妊娠监测', icon: <Baby size={16} /> },
  { key: 'offspring', label: '幼崽哺育', icon: <Users size={16} /> },
];

const breedingStats = [
  { month: '1月', 出生数: 3, 配种数: 8 },
  { month: '2月', 出生数: 2, 配种数: 6 },
  { month: '3月', 出生数: 5, 配种数: 10 },
  { month: '4月', 出生数: 4, 配种数: 12 },
  { month: '5月', 出生数: 6, 配种数: 9 },
  { month: '6月', 出生数: 3, 配种数: 7 },
];

const growthData = [
  { week: '第1周', 体重: 120, 身高: 100 },
  { week: '第2周', 体重: 135, 身高: 105 },
  { week: '第3周', 体重: 155, 身高: 110 },
  { week: '第4周', 体重: 180, 身高: 115 },
  { week: '第5周', 体重: 210, 身高: 120 },
  { week: '第6周', 体重: 245, 身高: 125 },
];

export default function Breeding() {
  const { breedingRecords, animals } = useAppStore();
  const [activeTab, setActiveTab] = useState('estrus');

  const getAnimalName = (id?: string) => {
    const animal = animals.find(a => a.id === id);
    return animal?.name || '-';
  };

  const getAnimalPhoto = (id?: string) => {
    const animal = animals.find(a => a.id === id);
    return animal?.photoUrl || '';
  };

  const typeLabels: Record<string, string> = {
    estrus: '发情',
    mating: '配种',
    pregnancy: '妊娠',
    birth: '分娩',
    weaning: '断奶',
  };

  const renderEstrusTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">发情配种记录</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors">
            <Plus size={16} />
            新增记录
          </button>
        </div>
        <DataTable
          columns={[
            { key: 'animal', title: '雌性个体', render: (row: any) => (
              <div className="flex items-center gap-3">
                <img src={row.animalPhoto} alt="" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-medium text-gray-800">{row.animalName}</p>
                  <p className="text-xs text-gray-500">{row.species}</p>
                </div>
              </div>
            ) },
            { key: 'type', title: '类型', render: (row: any) => (
              <span className="px-3 py-1 bg-rose-50 text-rose-700 rounded-full text-sm font-medium">
                {typeLabels[row.type] || row.type}
              </span>
            ) },
            { key: 'date', title: '日期' },
            { key: 'partner', title: '配种对象', render: (row: any) => (
              row.partnerName ? (
                <div className="flex items-center gap-2">
                  <img src={row.partnerPhoto} alt="" className="w-8 h-8 rounded-full object-cover" />
                  <span className="text-sm font-medium">{row.partnerName}</span>
                </div>
              ) : '-'
            ) },
            { key: 'method', title: '配种方式', render: (row: any) => row.method || '自然交配' },
            { key: 'status', title: '状态', render: (row: any) => <StatusBadge status={row.status} /> },
            { key: 'notes', title: '备注' },
          ]}
          data={breedingRecords.filter(r => r.type === 'estrus' || r.type === 'mating').map((record) => {
            const animal = animals.find(a => a.id === record.animalId);
            return {
              id: record.id,
              animalName: animal?.name || '-',
              animalPhoto: animal?.photoUrl || '',
              species: animal?.commonName || '-',
              type: record.type,
              date: record.date,
              partnerName: record.partnerName,
              partnerPhoto: getAnimalPhoto(record.partnerId),
              method: record.method,
              status: record.status,
              notes: record.notes,
            };
          })}
          rowKey="id"
          pagination={false}
        />
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">繁育统计趋势</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={breedingStats}>
              <defs>
                <linearGradient id="colorBirths" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorMatings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }}
              />
              <Legend />
              <Area type="monotone" dataKey="出生数" stroke="#ec4899" strokeWidth={2} fill="url(#colorBirths)" />
              <Area type="monotone" dataKey="配种数" stroke="#3b82f6" strokeWidth={2} fill="url(#colorMatings)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderPregnancyTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-6">
        {breedingRecords.filter(r => r.type === 'pregnancy').map((record) => {
          const animal = animals.find(a => a.id === record.animalId);
          const startDate = new Date(record.date);
          const today = new Date();
          const daysPregnant = Math.floor((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
          const totalDays = 150;
          const progress = Math.min((daysPregnant / totalDays) * 100, 100);

          return (
            <div key={record.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start gap-4 mb-6">
                <img src={animal?.photoUrl} alt="" className="w-20 h-20 rounded-xl object-cover" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{animal?.name}</h3>
                      <p className="text-sm text-gray-500">{animal?.commonName}</p>
                    </div>
                    <StatusBadge status={record.status} />
                  </div>
                  <p className="text-sm text-gray-600">
                    配种对象：{record.partnerName || '-'}
                  </p>
                  <p className="text-sm text-gray-600">
                    受孕日期：{record.date}
                  </p>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-500">孕期进度</span>
                  <span className="font-medium text-rose-600">{daysPregnant}天 / {totalDays}天</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-rose-400 to-rose-500 rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                  <span>已完成 {Math.round(progress)}%</span>
                  <span>预计预产期：{record.expectedDeliveryDate}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-xl font-bold text-rose-600">{daysPregnant}</p>
                  <p className="text-xs text-gray-500">已怀孕天数</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-xl font-bold text-blue-600">{totalDays - daysPregnant}</p>
                  <p className="text-xs text-gray-500">剩余天数</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-xl font-bold text-amber-600">正常</p>
                  <p className="text-xs text-gray-500">健康状态</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderOffspringTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">幼崽照片墙</h3>
        <div className="grid grid-cols-4 gap-4">
          {animals.filter(a => {
            const birth = new Date(a.birthDate);
            const now = new Date();
            const months = (now.getFullYear() - birth.getFullYear()) * 12 + (now.getMonth() - birth.getMonth());
            return months < 24;
          }).map((animal) => (
            <div key={animal.id} className="group relative rounded-2xl overflow-hidden aspect-square cursor-pointer hover:shadow-lg transition-all">
              <img src={animal.photoUrl} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white translate-y-full group-hover:translate-y-0 transition-transform">
                <h4 className="font-bold text-lg">{animal.name}</h4>
                <p className="text-sm text-white/80">{animal.commonName}</p>
                <p className="text-xs text-white/60">出生于 {animal.birthDate}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">幼崽生长曲线 - 小花</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="week" stroke="#6b7280" fontSize={12} />
                <YAxis yAxisId="left" stroke="#6b7280" fontSize={12} />
                <YAxis yAxisId="right" orientation="right" stroke="#6b7280" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }}
                />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="体重" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 4 }} name="体重(kg)" />
                <Line yAxisId="right" type="monotone" dataKey="身高" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 4 }} name="身高(cm)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">哺育记录</h3>
          <DataTable
            columns={[
              { key: 'animal', title: '幼崽', render: (row: any) => (
                <div className="flex items-center gap-2">
                  <img src={row.photo} alt="" className="w-8 h-8 rounded-full object-cover" />
                  <span className="text-sm font-medium">{row.name}</span>
                </div>
              ) },
              { key: 'type', title: '记录类型' },
              { key: 'date', title: '日期' },
              { key: 'weight', title: '体重', align: 'center' },
              { key: 'notes', title: '备注' },
            ]}
            data={[
              { id: 1, name: '小花', photo: getAnimalPhoto('a8'), type: '体重测量', date: '2026-06-16', weight: '245kg', notes: '生长良好' },
              { id: 2, name: '小花', photo: getAnimalPhoto('a8'), type: '健康检查', date: '2026-06-15', weight: '230kg', notes: '各项指标正常' },
              { id: 3, name: '小花', photo: getAnimalPhoto('a8'), type: '疫苗接种', date: '2026-06-10', weight: '210kg', notes: '无不良反应' },
              { id: 4, name: '小花', photo: getAnimalPhoto('a8'), type: '断奶记录', date: '2026-04-10', weight: '120kg', notes: '成功断奶' },
            ]}
            rowKey="id"
            pagination={false}
          />
        </div>
      </div>
    </div>
  );

  return (
    <Layout title="繁育记录" subtitle="管理动物发情、配种、妊娠和幼崽哺育记录">
      <div className="space-y-6">
        <div className="grid grid-cols-5 gap-6">
          <DataCard title="发情个体" value={breedingRecords.filter(r => r.type === 'estrus').length} icon={Heart} color="rose" />
          <DataCard title="配种记录" value={breedingRecords.filter(r => r.type === 'mating').length} icon={Users} color="blue" />
          <DataCard title="妊娠个体" value={breedingRecords.filter(r => r.type === 'pregnancy').length} icon={Baby} color="purple" />
          <DataCard title="本年出生" value={breedingRecords.filter(r => r.type === 'birth').reduce((sum, r) => sum + (r.offspringCount || 0), 0)} icon={Baby} color="emerald" trend={{ value: 15, isPositive: true }} />
          <DataCard title="断奶幼崽" value={breedingRecords.filter(r => r.type === 'weaning').length} icon={TrendingUp} color="amber" />
        </div>

        <Tabs tabs={tabs} activeKey={activeTab} onChange={setActiveTab} />

        {activeTab === 'estrus' && renderEstrusTab()}
        {activeTab === 'pregnancy' && renderPregnancyTab()}
        {activeTab === 'offspring' && renderOffspringTab()}
      </div>
    </Layout>
  );
}
