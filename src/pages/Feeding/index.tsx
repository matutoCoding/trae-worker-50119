import { useState } from 'react';
import Layout from '../../components/Layout';
import DataCard from '../../components/DataCard';
import Tabs from '../../components/Tabs';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import { useAppStore } from '../../store';
import { UtensilsCrossed, Package, Clock, TrendingUp, Plus, Check, X, Wheat, Droplets, Leaf, Beef } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { generateFeedingStats } from '../../data/mockData';

const tabs = [
  { key: 'formula', label: '饲料配比', icon: <Package size={16} /> },
  { key: 'schedule', label: '投喂计划', icon: <Clock size={16} /> },
  { key: 'records', label: '饲喂记录', icon: <UtensilsCrossed size={16} /> },
];

export default function Feeding() {
  const { feedFormulas, feedingRecords, animals, updateFeedingRecord } = useAppStore();
  const [activeTab, setActiveTab] = useState('formula');
  const feedingStats = generateFeedingStats();

  const handleCompleteFeeding = (recordId: string) => {
    updateFeedingRecord(recordId, {
      status: 'completed',
      actualTime: new Date().toISOString(),
      consumptionRate: 90 + Math.floor(Math.random() * 10),
    });
  };

  const renderFormulaTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-6">
        {feedFormulas.map((formula) => (
          <div key={formula.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{formula.name}</h3>
                <p className="text-sm text-gray-500">适用于：{formula.suitableSpecies.join('、')}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                formula.currentStock > 500 ? 'bg-emerald-100 text-emerald-700' :
                formula.currentStock > 200 ? 'bg-amber-100 text-amber-700' :
                'bg-rose-100 text-rose-700'
              }`}>
                库存 {formula.currentStock} {formula.stockUnit}
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">营养成分</p>
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center bg-blue-50 rounded-lg p-3">
                  <p className="text-xl font-bold text-blue-600">{formula.nutritionFacts.protein}%</p>
                  <p className="text-xs text-gray-500">蛋白质</p>
                </div>
                <div className="text-center bg-amber-50 rounded-lg p-3">
                  <p className="text-xl font-bold text-amber-600">{formula.nutritionFacts.fat}%</p>
                  <p className="text-xs text-gray-500">脂肪</p>
                </div>
                <div className="text-center bg-emerald-50 rounded-lg p-3">
                  <p className="text-xl font-bold text-emerald-600">{formula.nutritionFacts.carbs}%</p>
                  <p className="text-xs text-gray-500">碳水</p>
                </div>
                <div className="text-center bg-purple-50 rounded-lg p-3">
                  <p className="text-lg font-bold text-purple-600">V</p>
                  <p className="text-xs text-gray-500">{formula.nutritionFacts.vitamins}</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">配方成分</p>
              <div className="space-y-2">
                {formula.ingredients.map((ing, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-2">
                    <div className="flex items-center gap-2">
                      {idx % 4 === 0 && <Wheat size={16} className="text-amber-500" />}
                      {idx % 4 === 1 && <Beef size={16} className="text-rose-500" />}
                      {idx % 4 === 2 && <Leaf size={16} className="text-emerald-500" />}
                      {idx % 4 === 3 && <Droplets size={16} className="text-blue-500" />}
                      <span className="text-sm text-gray-700">{ing.name}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-600">{ing.quantity} {ing.unit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
              <div className="flex-1 mr-4">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                  <span>库存进度</span>
                  <span>{formula.currentStock}/{formula.currentStock * 1.5} {formula.stockUnit}</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      formula.currentStock / (formula.currentStock * 1.5) > 0.5 ? 'bg-emerald-500' :
                      formula.currentStock / (formula.currentStock * 1.5) > 0.25 ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${(formula.currentStock / (formula.currentStock * 1.5)) * 100}%` }}
                  />
                </div>
              </div>
              <button className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors text-sm font-medium">
                编辑配方
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderScheduleTab = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">今日投喂计划</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors">
            <Plus size={16} />
            新增计划
          </button>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-emerald-50 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-emerald-600">{feedingRecords.filter(r => r.status === 'completed').length}</p>
            <p className="text-sm text-emerald-700">已完成</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-amber-600">{feedingRecords.filter(r => r.status === 'pending').length}</p>
            <p className="text-sm text-amber-700">待执行</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-gray-600">{feedingRecords.filter(r => r.status === 'skipped').length}</p>
            <p className="text-sm text-gray-700">已跳过</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-blue-600">{Math.round(feedingRecords.filter(r => r.status === 'completed').reduce((sum, r) => sum + (r.consumptionRate || 0), 0) / (feedingRecords.filter(r => r.status === 'completed').length || 1))}%</p>
            <p className="text-sm text-blue-700">平均采食率</p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-6">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={feedingStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }}
                />
                <Legend />
                <Bar dataKey="已完成" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="待执行" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="已跳过" fill="#9ca3af" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  const renderRecordsTab = () => (
    <div className="space-y-6">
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
          { key: 'formula', title: '饲料配方' },
          { key: 'quantity', title: '投喂量', align: 'center' },
          { key: 'scheduledTime', title: '计划时间' },
          { key: 'actualTime', title: '实际时间' },
          { key: 'feeder', title: '饲养员' },
          { key: 'consumption', title: '采食率', align: 'center', render: (row: any) => (
            row.consumptionRate !== undefined ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${row.consumptionRate >= 90 ? 'bg-emerald-500' : row.consumptionRate >= 70 ? 'bg-amber-500' : 'bg-rose-500'}`}
                    style={{ width: `${row.consumptionRate}%` }}
                  />
                </div>
                <span className="text-sm font-medium">{row.consumptionRate}%</span>
              </div>
            ) : '-'
          ) },
          { key: 'status', title: '状态', render: (row: any) => <StatusBadge status={row.status} /> },
          { key: 'action', title: '操作', align: 'center', render: (row: any) => (
            row.status === 'pending' ? (
              <div className="flex items-center justify-center gap-2">
                <button
                  onClick={() => handleCompleteFeeding(row.id)}
                  className="p-1.5 bg-emerald-100 text-emerald-600 rounded-lg hover:bg-emerald-200 transition-colors"
                  title="标记完成"
                >
                  <Check size={16} />
                </button>
                <button className="p-1.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors" title="跳过">
                  <X size={16} />
                </button>
              </div>
            ) : (
              <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">查看</button>
            )
          ) },
        ]}
        data={feedingRecords.map((record) => {
          const animal = animals.find(a => a.id === record.animalId);
          const formula = feedFormulas.find(f => f.id === record.formulaId);
          return {
            id: record.id,
            animalName: animal?.name || '-',
            animalPhoto: animal?.photoUrl || '',
            species: animal?.commonName || '-',
            formula: formula?.name || '-',
            quantity: `${record.quantity} ${record.unit}`,
            scheduledTime: record.scheduledTime,
            actualTime: record.actualTime || '-',
            feeder: record.feederName,
            consumptionRate: record.consumptionRate,
            status: record.status,
            notes: record.notes,
          };
        })}
        rowKey="id"
        pagination={false}
      />
    </div>
  );

  return (
    <Layout title="饲喂管理" subtitle="管理饲料配方、投喂计划和饲喂记录">
      <div className="space-y-6">
        <div className="grid grid-cols-4 gap-6">
          <DataCard title="饲料配方" value={feedFormulas.length} icon={Package} color="blue" />
          <DataCard title="今日饲喂任务" value={feedingRecords.length} icon={UtensilsCrossed} color="emerald" trend={{ value: 12, isPositive: true }} />
          <DataCard title="已完成" value={feedingRecords.filter(r => r.status === 'completed').length} icon={Check} color="emerald" />
          <DataCard title="待执行" value={feedingRecords.filter(r => r.status === 'pending').length} icon={Clock} color="amber" />
        </div>

        <Tabs tabs={tabs} activeKey={activeTab} onChange={setActiveTab} />

        {activeTab === 'formula' && renderFormulaTab()}
        {activeTab === 'schedule' && renderScheduleTab()}
        {activeTab === 'records' && renderRecordsTab()}
      </div>
    </Layout>
  );
}
