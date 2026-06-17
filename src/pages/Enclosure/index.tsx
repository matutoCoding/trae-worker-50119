import { useState } from 'react';
import Layout from '../../components/Layout';
import DataCard from '../../components/DataCard';
import Tabs from '../../components/Tabs';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import { useAppStore } from '../../store';
import { Home, Thermometer, Droplets, Sparkles, Plus, AlertTriangle, Clock, Wrench, CheckCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { generateTemperatureData } from '../../data/mockData';

const tabs = [
  { key: 'environment', label: '温湿监测', icon: <Thermometer size={16} /> },
  { key: 'cleaning', label: '清洁记录', icon: <Sparkles size={16} /> },
  { key: 'equipment', label: '设备管理', icon: <Wrench size={16} /> },
];

export default function Enclosure() {
  const { enclosures, environmentRecords } = useAppStore();
  const [activeTab, setActiveTab] = useState('environment');
  const tempData = generateTemperatureData(7);

  const renderEnvironmentTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-6">
        {enclosures.map((enclosure) => {
          const latestRecord = environmentRecords.filter(r => r.enclosureId === enclosure.id).sort((a, b) => 
            new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
          )[0];

          return (
            <div key={enclosure.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{enclosure.name}</h3>
                  <p className="text-sm text-gray-500">{enclosure.type} · {enclosure.location}</p>
                </div>
                <StatusBadge status={latestRecord?.cleaningStatus === 'clean' ? 'normal' : latestRecord?.cleaningStatus === 'needs-cleaning' ? 'maintenance' : 'cleaning'} />
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 text-center">
                  <Thermometer className="mx-auto mb-2 text-orange-500" size={24} />
                  <p className="text-2xl font-bold text-orange-600">
                    {latestRecord?.temperature || '--'}°{latestRecord?.temperatureUnit || 'C'}
                  </p>
                  <p className="text-xs text-orange-600/70">当前温度</p>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 text-center">
                  <Droplets className="mx-auto mb-2 text-blue-500" size={24} />
                  <p className="text-2xl font-bold text-blue-600">
                    {latestRecord?.humidity || '--'}%
                  </p>
                  <p className="text-xs text-blue-600/70">当前湿度</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">饲养数量</span>
                  <span className="font-medium">{enclosure.currentOccupancy}/{enclosure.capacity} 只</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all"
                    style={{ width: `${(enclosure.currentOccupancy / enclosure.capacity) * 100}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">面积</span>
                  <span className="font-medium">{enclosure.area} m²</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {enclosure.features.map((feature, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {latestRecord?.cleaningStatus === 'needs-cleaning' && (
                <div className="mt-4 flex items-center gap-2 p-3 bg-rose-50 rounded-xl text-rose-600">
                  <AlertTriangle size={16} />
                  <span className="text-sm">需要清洁</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">温度趋势（7天）</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={tempData}>
                <defs>
                  <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="time" stroke="#6b7280" fontSize={10} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="温度" stroke="#f97316" strokeWidth={2} fill="url(#tempGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">湿度趋势（7天）</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={tempData}>
                <defs>
                  <linearGradient id="humidityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="time" stroke="#6b7280" fontSize={10} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="湿度" stroke="#3b82f6" strokeWidth={2} fill="url(#humidityGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCleaningTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">清洁计划与记录</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors">
            <Plus size={16} />
            新增清洁计划
          </button>
        </div>

        <DataTable
          columns={[
            { key: 'enclosure', title: '笼舍', render: (row: any) => (
              <div>
                <p className="font-medium text-gray-800">{row.name}</p>
                <p className="text-xs text-gray-500">{row.type}</p>
              </div>
            ) },
            { key: 'lastCleaned', title: '上次清洁', render: (row: any) => row.lastCleaned || '-' },
            { key: 'nextCleaning', title: '下次清洁', render: (row: any) => (
              <span className="text-amber-600 font-medium">{row.nextCleaning || '-'}</span>
            ) },
            { key: 'status', title: '清洁状态', render: (row: any) => (
              <StatusBadge status={row.cleaningStatus === 'clean' ? 'clean' : row.cleaningStatus === 'needs-cleaning' ? 'needs-cleaning' : 'scheduled-clean'} />
            ) },
            { key: 'action', title: '操作', align: 'center', render: () => (
              <div className="flex items-center justify-center gap-2">
                <button className="px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg text-sm font-medium hover:bg-emerald-100 transition-colors">
                  标记清洁
                </button>
              </div>
            ) },
          ]}
          data={enclosures.map((enclosure) => {
            const latestRecord = environmentRecords.filter(r => r.enclosureId === enclosure.id).sort((a, b) => 
              new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
            )[0];
            return {
              id: enclosure.id,
              name: enclosure.name,
              type: enclosure.type,
              lastCleaned: latestRecord?.lastCleaned,
              nextCleaning: latestRecord?.nextCleaning,
              cleaningStatus: latestRecord?.cleaningStatus || 'scheduled-clean',
            };
          })}
          rowKey="id"
          pagination={false}
        />
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">消毒记录</h3>
        <DataTable
          columns={[
            { key: 'enclosure', title: '笼舍' },
            { key: 'date', title: '消毒日期' },
            { key: 'type', title: '消毒类型' },
            { key: 'agent', title: '消毒剂' },
            { key: 'operator', title: '操作人员' },
            { key: 'duration', title: '消毒时长', align: 'center' },
            { key: 'notes', title: '备注' },
          ]}
          data={[
            { id: 1, enclosure: '熊猫馆A区', date: '2026-06-17', type: '常规消毒', agent: '84消毒液', operator: '张饲养员', duration: '30分钟', notes: '全面消毒' },
            { id: 2, enclosure: '猛兽区虎山', date: '2026-06-16', type: '彻底消毒', agent: '过氧乙酸', operator: '李饲养员', duration: '60分钟', notes: '含空气消毒' },
            { id: 3, enclosure: '灵长类馆', date: '2026-06-17', type: '常规消毒', agent: '新洁尔灭', operator: '王饲养员', duration: '25分钟', notes: '-' },
            { id: 4, enclosure: '非洲草原区', date: '2026-06-15', type: '环境消毒', agent: '漂白粉', operator: '赵饲养员', duration: '120分钟', notes: '外围消毒' },
          ]}
          rowKey="id"
          pagination={false}
        />
      </div>
    </div>
  );

  const renderEquipmentTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-6">
        <DataCard title="设备总数" value={28} icon={Wrench} color="blue" />
        <DataCard title="正常运行" value={25} icon={CheckCircle} color="emerald" />
        <DataCard title="维护中" value={2} icon={Clock} color="amber" />
        <DataCard title="故障报修" value={1} icon={AlertTriangle} color="rose" />
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">设备清单</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors">
            <Plus size={16} />
            新增设备
          </button>
        </div>

        <DataTable
          columns={[
            { key: 'name', title: '设备名称' },
            { key: 'enclosure', title: '所属笼舍' },
            { key: 'type', title: '设备类型' },
            { key: 'installDate', title: '安装日期' },
            { key: 'lastMaintenance', title: '上次维护' },
            { key: 'nextMaintenance', title: '下次维护' },
            { key: 'status', title: '状态', render: (row: any) => (
              <StatusBadge status={row.status === 'normal' ? 'normal' : row.status === 'maintenance' ? 'maintenance' : 'cleaning'} />
            ) },
            { key: 'action', title: '操作', align: 'center', render: () => (
              <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">维护</button>
            ) },
          ]}
          data={[
            { id: 1, name: '恒温系统', enclosure: '熊猫馆A区', type: '温控设备', installDate: '2025-03-15', lastMaintenance: '2026-05-15', nextMaintenance: '2026-07-15', status: 'normal' },
            { id: 2, name: '喷淋系统', enclosure: '猛兽区虎山', type: '清洁设备', installDate: '2024-11-20', lastMaintenance: '2026-06-01', nextMaintenance: '2026-09-01', status: 'normal' },
            { id: 3, name: '空气净化器', enclosure: '隔离检疫区', type: '通风设备', installDate: '2026-01-10', lastMaintenance: '2026-06-10', nextMaintenance: '2026-07-10', status: 'normal' },
            { id: 4, name: '加热灯组', enclosure: '灵长类馆', type: '温控设备', installDate: '2025-08-05', lastMaintenance: '2026-04-05', nextMaintenance: '2026-07-05', status: 'maintenance' },
            { id: 5, name: '大型鱼缸过滤系统', enclosure: '水族馆', type: '净化设备', installDate: '2023-12-01', lastMaintenance: '2026-03-01', nextMaintenance: '2026-06-20', status: 'maintenance' },
            { id: 6, name: '自动喂食器', enclosure: '非洲草原区', type: '饲喂设备', installDate: '2025-06-18', lastMaintenance: '2026-05-18', nextMaintenance: '2026-06-25', status: 'cleaning' },
          ]}
          rowKey="id"
          pagination={false}
        />
      </div>
    </div>
  );

  return (
    <Layout title="笼舍环境" subtitle="管理笼舍温湿度、清洁记录和设备维护">
      <div className="space-y-6">
        <div className="grid grid-cols-5 gap-6">
          <DataCard title="笼舍总数" value={enclosures.length} icon={Home} color="emerald" />
          <DataCard title="正常运行" value={enclosures.filter(e => e.status === 'normal').length} icon={CheckCircle} color="blue" />
          <DataCard title="清洁中" value={enclosures.filter(e => e.status === 'cleaning').length} icon={Sparkles} color="purple" />
          <DataCard title="维护中" value={enclosures.filter(e => e.status === 'maintenance').length} icon={Wrench} color="amber" />
          <DataCard title="环境告警" value={environmentRecords.filter(r => r.cleaningStatus === 'needs-cleaning').length} icon={AlertTriangle} color="rose" />
        </div>

        <Tabs tabs={tabs} activeKey={activeTab} onChange={setActiveTab} />

        {activeTab === 'environment' && renderEnvironmentTab()}
        {activeTab === 'cleaning' && renderCleaningTab()}
        {activeTab === 'equipment' && renderEquipmentTab()}
      </div>
    </Layout>
  );
}


