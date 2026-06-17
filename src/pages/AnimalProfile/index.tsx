import { useState } from 'react';
import Layout from '../../components/Layout';
import DataCard from '../../components/DataCard';
import Tabs from '../../components/Tabs';
import AnimalCard from '../../components/AnimalCard';
import DataTable from '../../components/DataTable';
import Modal from '../../components/Modal';
import StatusBadge from '../../components/StatusBadge';
import { useAppStore } from '../../store';
import { PawPrint, Users, Activity, Search, Filter, Plus, X, Calendar, MapPin, Info, FileText, Stethoscope, Baby, ClipboardList, CheckCircle, AlertTriangle, Clock } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { generateHealthStats } from '../../data/mockData';
import type { Animal } from '../../types';

const tabs = [
  { key: 'profile', label: '个体档案', icon: <PawPrint size={16} /> },
  { key: 'bloodline', label: '谱系血缘', icon: <Users size={16} /> },
  { key: 'quarantine', label: '检疫隔离', icon: <Activity size={16} /> },
];

const statusFilters = [
  { key: 'all', label: '全部' },
  { key: 'healthy', label: '健康' },
  { key: 'sick', label: '患病' },
  { key: 'quarantine', label: '检疫中' },
  { key: 'breeding', label: '繁育中' },
];

export default function AnimalProfile() {
  const { animals, enclosures, quarantineRecords, selectedAnimal, setSelectedAnimal, activeTab, setActiveTab, getAnimalById, getEnclosureById } = useAppStore();
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [detailModal, setDetailModal] = useState(false);

  const filteredAnimals = animals.filter((animal) => {
    const matchesStatus = statusFilter === 'all' || animal.status === statusFilter;
    const matchesSearch = animal.name.includes(searchQuery) || animal.commonName.includes(searchQuery) || animal.species.includes(searchQuery);
    return matchesStatus && matchesSearch;
  });

  const healthStats = generateHealthStats();

  const handleAnimalClick = (animal: Animal) => {
    setSelectedAnimal(animal);
    setDetailModal(true);
  };

  const renderProfileTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="搜索动物名称、物种..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-gray-200">
            {statusFilters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setStatusFilter(filter.key)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  statusFilter === filter.key
                    ? 'bg-emerald-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors shadow-sm">
          <Plus size={18} />
          新增动物
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredAnimals.map((animal) => (
          <AnimalCard
            key={animal.id}
            animal={animal}
            onClick={() => handleAnimalClick(animal)}
            selected={selectedAnimal?.id === animal.id}
          />
        ))}
      </div>

      {filteredAnimals.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <Search size={48} className="mx-auto mb-4 opacity-50" />
          <p>没有找到匹配的动物</p>
        </div>
      )}
    </div>
  );

  const renderBloodlineTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-6">
        <DataCard title="繁育配对数" value={selectedAnimal ? (selectedAnimal.offspringIds?.length || 0) : 3} icon={Baby} color="rose" />
        <DataCard title="后代数量" value={selectedAnimal ? (selectedAnimal.offspringIds?.length || 0) : 5} icon={PawPrint} color="emerald" />
        <DataCard title="谱系深度" value="4代" icon={Users} color="purple" />
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">谱系血缘关系图</h3>
        <div className="min-h-[400px] bg-gradient-to-br from-emerald-50 to-transparent rounded-xl p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="flex items-center justify-center gap-8 mb-8">
              <div className="w-24 h-24 bg-white rounded-full border-4 border-emerald-300 flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <p className="text-xs text-gray-500">祖父</p>
                  <p className="font-semibold text-gray-800">大猫</p>
                </div>
              </div>
              <div className="w-24 h-24 bg-white rounded-full border-4 border-rose-300 flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <p className="text-xs text-gray-500">祖母</p>
                  <p className="font-semibold text-gray-800">美美</p>
                </div>
              </div>
              <div className="w-24 h-24 bg-white rounded-full border-4 border-emerald-300 flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <p className="text-xs text-gray-500">外祖父</p>
                  <p className="font-semibold text-gray-800">明明</p>
                </div>
              </div>
              <div className="w-24 h-24 bg-white rounded-full border-4 border-rose-300 flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <p className="text-xs text-gray-500">外祖母</p>
                  <p className="font-semibold text-gray-800">丽丽</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-8 mb-8">
              <div className="w-28 h-28 bg-white rounded-full border-4 border-emerald-400 flex items-center justify-center shadow-xl">
                <div className="text-center">
                  <p className="text-xs text-gray-500">父亲</p>
                  <p className="font-semibold text-gray-800">团团</p>
                </div>
              </div>
              <div className="w-28 h-28 bg-white rounded-full border-4 border-rose-400 flex items-center justify-center shadow-xl">
                <div className="text-center">
                  <p className="text-xs text-gray-500">母亲</p>
                  <p className="font-semibold text-gray-800">圆圆</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="w-32 h-32 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl ring-4 ring-emerald-200">
                <div className="text-center text-white">
                  <p className="text-xs text-emerald-100">当前</p>
                  <p className="font-bold text-lg">{selectedAnimal?.name || '团团'}</p>
                  <p className="text-xs text-emerald-100">{selectedAnimal?.commonName || '大熊猫'}</p>
                </div>
              </div>
            </div>
            {selectedAnimal?.offspringIds && selectedAnimal.offspringIds.length > 0 && (
              <div className="flex items-center justify-center gap-4 mt-8">
                {selectedAnimal.offspringIds.slice(0, 3).map((id, idx) => (
                  <div key={id} className="w-20 h-20 bg-white rounded-full border-4 border-amber-300 flex items-center justify-center shadow-lg">
                    <div className="text-center">
                      <p className="text-xs text-gray-500">幼崽{idx + 1}</p>
                      <p className="font-semibold text-gray-800">小{idx + 1}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">繁育配对建议</h3>
        <DataTable
          columns={[
            { key: 'name', title: '配对对象' },
            { key: 'species', title: '物种' },
            { key: 'age', title: '年龄' },
            { key: 'health', title: '健康状态' },
            { key: 'relation', title: '亲缘关系' },
            { key: 'matchScore', title: '匹配度', align: 'center', render: (row: any) => (
              <div className="flex items-center justify-center gap-2">
                <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full" style={{ width: `${row.matchScore}%` }} />
                </div>
                <span className="text-sm font-medium text-emerald-600">{row.matchScore}%</span>
              </div>
            ) },
          ]}
          data={animals.filter(a => a.id !== selectedAnimal?.id && a.gender !== selectedAnimal?.gender).slice(0, 3).map((a, idx) => ({
            id: a.id,
            name: a.name,
            species: a.commonName,
            age: `${new Date().getFullYear() - new Date(a.birthDate).getFullYear()}岁`,
            health: <StatusBadge status={a.status} />,
            relation: idx === 0 ? '无亲缘关系' : '远亲',
            matchScore: [95, 88, 82][idx],
          }))}
          rowKey="id"
          pagination={false}
        />
      </div>
    </div>
  );

  const renderQuarantineTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-6">
        <DataCard title="正在隔离" value={quarantineRecords.filter(q => q.status === 'active').length} icon={Activity} color="blue" />
        <DataCard title="已解除隔离" value={quarantineRecords.filter(q => q.status === 'released').length} icon={CheckCircle} color="emerald" />
        <DataCard title="隔离延期" value={quarantineRecords.filter(q => q.status === 'extended').length} icon={Clock} color="amber" />
        <DataCard title="平均隔离期" value="30天" icon={Calendar} color="purple" />
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">检疫隔离记录</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors">
            <Plus size={16} />
            新增隔离
          </button>
        </div>
        <DataTable
          columns={[
            { key: 'animal', title: '动物信息', render: (row: any) => (
              <div className="flex items-center gap-3">
                <img src={row.animalPhoto} alt="" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-medium text-gray-800">{row.animalName}</p>
                  <p className="text-xs text-gray-500">{row.species}</p>
                </div>
              </div>
            ) },
            { key: 'reason', title: '隔离原因' },
            { key: 'startDate', title: '开始日期' },
            { key: 'days', title: '已隔离天数', align: 'center', render: (row: any) => (
              <span className="font-medium text-blue-600">{row.days}天</span>
            ) },
            { key: 'location', title: '隔离地点' },
            { key: 'status', title: '状态', render: (row: any) => <StatusBadge status={row.status} /> },
            { key: 'action', title: '操作', align: 'center', render: () => (
              <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">查看详情</button>
            ) },
          ]}
          data={quarantineRecords.map((q) => {
            const animal = getAnimalById(q.animalId);
            return {
              id: q.id,
              animalName: animal?.name || '-',
              animalPhoto: animal?.photoUrl || '',
              species: animal?.commonName || '-',
              reason: q.reason,
              startDate: q.startDate,
              days: Math.floor((Date.now() - new Date(q.startDate).getTime()) / (1000 * 60 * 60 * 24)),
              location: q.quarantineLocation,
              status: q.status,
            };
          })}
          rowKey="id"
          pagination={false}
        />
      </div>
    </div>
  );

  const renderDetailModal = () => (
    <Modal
      isOpen={detailModal}
      onClose={() => setDetailModal(false)}
      title={`${selectedAnimal?.name} - 档案详情`}
      size="xl"
      footer={
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDetailModal(false)}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
          >
            关闭
          </button>
          <button className="px-4 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors">
            编辑档案
          </button>
        </div>
      }
    >
      {selectedAnimal && (
        <div className="space-y-6">
          <div className="flex gap-6">
            <div className="w-64 h-64 rounded-2xl overflow-hidden flex-shrink-0">
              <img src={selectedAnimal.photoUrl} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">{selectedAnimal.name}</h3>
                  <p className="text-gray-500">{selectedAnimal.commonName} · {selectedAnimal.species}</p>
                </div>
                <StatusBadge status={selectedAnimal.status} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-1">性别</p>
                  <p className="font-medium">
                    {selectedAnimal.gender === 'male' ? '♂ 雄性' : selectedAnimal.gender === 'female' ? '♀ 雌性' : '未知'}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-1">出生日期</p>
                  <p className="font-medium">{selectedAnimal.birthDate}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-1">体重</p>
                  <p className="font-medium">{selectedAnimal.weight} kg</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-1">身高</p>
                  <p className="font-medium">{selectedAnimal.height || '-'} cm</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-1">来源</p>
                  <p className="font-medium">{selectedAnimal.origin}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-1">入馆日期</p>
                  <p className="font-medium">{selectedAnimal.arrivalDate}</p>
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1">特征描述</p>
                <p className="text-gray-700">{selectedAnimal.description}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6">
            <Tabs
              tabs={[
                { key: 'health', label: '健康记录', icon: <Stethoscope size={14} /> },
                { key: 'feeding', label: '饲喂记录', icon: <FileText size={14} /> },
                { key: 'breeding', label: '繁育记录', icon: <Baby size={14} /> },
                { key: 'behavior', label: '行为观察', icon: <Eye size={14} /> },
              ]}
              activeKey="health"
              onChange={() => {}}
            />
          </div>
        </div>
      )}
    </Modal>
  );

  return (
    <Layout title="动物档案" subtitle="管理动物园所有动物的个体信息">
      <div className="space-y-6">
        <div className="grid grid-cols-5 gap-6">
          <DataCard title="动物总数" value={animals.length} icon={PawPrint} color="emerald" trend={{ value: 5, isPositive: true }} />
          <DataCard title="健康个体" value={animals.filter(a => a.status === 'healthy').length} icon={CheckCircle} color="blue" />
          <DataCard title="患病个体" value={animals.filter(a => a.status === 'sick').length} icon={AlertTriangle} color="amber" />
          <DataCard title="检疫隔离" value={animals.filter(a => a.status === 'quarantine').length} icon={Activity} color="rose" />
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 mb-2">健康状态分布</p>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={healthStats}
                    cx="50%"
                    cy="50%"
                    innerRadius={25}
                    outerRadius={45}
                    dataKey="value"
                    paddingAngle={3}
                  >
                    {healthStats.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {healthStats.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1 text-xs">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-600">{item.name} {item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Tabs tabs={tabs} activeKey={activeTab} onChange={setActiveTab} />

        {activeTab === 'profile' && renderProfileTab()}
        {activeTab === 'bloodline' && renderBloodlineTab()}
        {activeTab === 'quarantine' && renderQuarantineTab()}

        {renderDetailModal()}
      </div>
    </Layout>
  );
}



function Eye(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>;
}
