import { useState } from 'react';
import Layout from '../../components/Layout';
import DataCard from '../../components/DataCard';
import Tabs from '../../components/Tabs';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import { useAppStore } from '../../store';
import { Eye, Sparkles, AlertTriangle, TrendingUp, Plus, Clock, Activity, BarChart3, PieChart as PieChartIcon } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { generateBehaviorStats } from '../../data/mockData';

const tabs = [
  { key: 'enrichment', label: '行为丰容', icon: <Sparkles size={16} /> },
  { key: 'stereotypic', label: '刻板行为观察', icon: <AlertTriangle size={16} /> },
  { key: 'analysis', label: '行为统计分析', icon: <TrendingUp size={16} /> },
];

const COLORS = ['#22c55e', '#3b82f6', '#eab308', '#ec4899', '#8b5cf6'];

export default function Behavior() {
  const { behaviorRecords, animals } = useAppStore();
  const [activeTab, setActiveTab] = useState('enrichment');
  const behaviorStats = generateBehaviorStats();

  const getAnimalName = (animalId: string) => {
    const animal = animals.find(a => a.id === animalId);
    return animal ? animal.name : '未知';
  };

  const getAnimalCommonName = (animalId: string) => {
    const animal = animals.find(a => a.id === animalId);
    return animal ? animal.commonName : '';
  };

  const renderEnrichmentTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-6">
        <DataCard title="今日观察记录" value={behaviorRecords.filter(r => r.date === '2026-06-17').length} icon={Eye} color="emerald" />
        <DataCard title="丰容项目使用" value={12} icon={Sparkles} color="blue" />
        <DataCard title="活跃动物" value={8} icon={Activity} color="purple" />
        <DataCard title="刻板行为预警" value={1} icon={AlertTriangle} color="rose" />
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">行为观察记录</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors">
            <Plus size={16} />
            新增观察记录
          </button>
        </div>

        <DataTable
          columns={[
            { key: 'animal', title: '动物', render: (row: any) => (
              <div>
                <p className="font-medium text-gray-800">{getAnimalName(row.animalId)}</p>
                <p className="text-xs text-gray-500">{getAnimalCommonName(row.animalId)}</p>
              </div>
            ) },
            { key: 'date', title: '观察日期' },
            { key: 'observer', title: '观察员', render: (row: any) => row.observerName },
            { key: 'behaviors', title: '主要行为', render: (row: any) => (
              <div className="flex flex-wrap gap-1">
                {row.behaviors.slice(0, 3).map((b: any, idx: number) => (
                  <span key={idx} className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded text-xs">
                    {b.type}
                  </span>
                ))}
                {row.behaviors.length > 3 && (
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                    +{row.behaviors.length - 3}
                  </span>
                )}
              </div>
            ) },
            { key: 'enrichment', title: '丰容项目', render: (row: any) => (
              <div className="flex flex-wrap gap-1">
                {row.enrichmentItems && row.enrichmentItems.length > 0 ? (
                  row.enrichmentItems.map((item: string, idx: number) => (
                    <span key={idx} className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-xs">
                      {item}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-400 text-xs">-</span>
                )}
              </div>
            ) },
            { key: 'duration', title: '总时长(分钟)', align: 'center', render: (row: any) => (
              <span className="font-semibold text-emerald-600">
                {row.behaviors.reduce((sum: number, b: any) => sum + b.duration, 0)}
              </span>
            ) },
            { key: 'status', title: '状态', render: (row: any) => (
              row.isStereotypic ? (
                <StatusBadge status="needs-cleaning" customLabel="存在刻板行为" />
              ) : (
                <StatusBadge status="normal" customLabel="正常" />
              )
            ) },
            { key: 'action', title: '操作', align: 'center', render: () => (
              <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">详情</button>
            ) },
          ]}
          data={behaviorRecords}
          rowKey="id"
        />
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">丰容物品管理</h3>
        <div className="grid grid-cols-5 gap-4">
          {[
            { name: '攀爬架', count: 8, status: '正常使用', icon: '🧗' },
            { name: '益智玩具', count: 15, status: '正常使用', icon: '🧩' },
            { name: '气味标记物', count: 6, status: '需要补充', icon: '🌸' },
            { name: '水果拼图', count: 10, status: '正常使用', icon: '🍎' },
            { name: '水池/泥塘', count: 4, status: '正常使用', icon: '💧' },
          ].map((item, idx) => (
            <div key={idx} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">{item.icon}</div>
              <p className="font-medium text-gray-800 mb-1">{item.name}</p>
              <p className="text-2xl font-bold text-emerald-600 mb-1">{item.count}</p>
              <StatusBadge status={item.status === '正常使用' ? 'normal' : 'maintenance'} customLabel={item.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStereotypicTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-6">
        <DataCard title="刻板行为动物" value={1} icon={AlertTriangle} color="rose" />
        <DataCard title="观察总时长" value="240分钟" icon={Clock} color="amber" />
        <DataCard title="行为类型" value={3} icon={Activity} color="blue" />
        <DataCard title="干预措施" value={2} icon={Sparkles} color="emerald" />
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">刻板行为观察记录</h3>
        <DataTable
          columns={[
            { key: 'animal', title: '动物', render: (row: any) => (
              <div>
                <p className="font-medium text-gray-800">{row.animalName}</p>
                <p className="text-xs text-gray-500">{row.commonName}</p>
              </div>
            ) },
            { key: 'behaviorType', title: '刻板行为类型' },
            { key: 'frequency', title: '发生频率(次/天)', align: 'center' },
            { key: 'duration', title: '每次时长(分钟)', align: 'center' },
            { key: 'intensity', title: '强度', render: (row: any) => (
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                row.intensity === 'high' ? 'bg-rose-100 text-rose-600' :
                row.intensity === 'medium' ? 'bg-amber-100 text-amber-600' :
                'bg-emerald-100 text-emerald-600'
              }`}>
                {row.intensity === 'high' ? '高' : row.intensity === 'medium' ? '中' : '低'}
              </span>
            ) },
            { key: 'startDate', title: '开始日期' },
            { key: 'intervention', title: '干预措施' },
            { key: 'trend', title: '趋势', render: (row: any) => (
              <span className={`flex items-center gap-1 text-sm ${
                row.trend === 'improving' ? 'text-emerald-600' :
                row.trend === 'stable' ? 'text-amber-600' :
                'text-rose-600'
              }`}>
                {row.trend === 'improving' ? '↘ 改善' : row.trend === 'stable' ? '→ 稳定' : '↗ 加重'}
              </span>
            ) },
          ]}
          data={[
            { id: 1, animalId: 'a5', animalName: '乐乐', commonName: '黑猩猩', behaviorType: '反复踱步', frequency: 15, duration: 5, intensity: 'medium', startDate: '2026-06-10', intervention: '增加丰容玩具、增加社交互动', trend: 'improving' },
            { id: 2, animalId: 'a5', animalName: '乐乐', commonName: '黑猩猩', behaviorType: '摇头晃脑', frequency: 8, duration: 2, intensity: 'low', startDate: '2026-06-12', intervention: '播放自然声音', trend: 'stable' },
          ]}
          rowKey="id"
          pagination={false}
        />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">刻板行为时间分布</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { time: '08:00', 踱步: 2, 摇头: 1 },
                { time: '10:00', 踱步: 5, 摇头: 2 },
                { time: '12:00', 踱步: 3, 摇头: 1 },
                { time: '14:00', 踱步: 4, 摇头: 3 },
                { time: '16:00', 踱步: 1, 摇头: 1 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="time" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }} />
                <Legend />
                <Bar dataKey="踱步" fill="#ec4899" radius={[4, 4, 0, 0]} />
                <Bar dataKey="摇头" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">干预效果追踪</h3>
          <div className="space-y-4">
            {[
              { date: '6月10日', measure: '发现刻板行为，开始记录', effect: 0 },
              { date: '6月12日', measure: '增加益智玩具3件', effect: 30 },
              { date: '6月14日', measure: '安排与其他黑猩猩社交', effect: 55 },
              { date: '6月16日', measure: '播放自然环境声音', effect: 75 },
              { date: '6月17日', measure: '水果拼图喂食训练', effect: 85 },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-16 text-sm text-gray-500 flex-shrink-0">{item.date}</div>
                <div className="flex-1">
                  <p className="text-sm text-gray-700 mb-1">{item.measure}</p>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-400 to-emerald-500 rounded-full transition-all"
                      style={{ width: `${item.effect}%` }}
                    />
                  </div>
                </div>
                <div className="w-12 text-right text-sm font-semibold text-emerald-600">{item.effect}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderAnalysisTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-6">
        <DataCard title="行为记录总数" value={behaviorRecords.length} icon={Eye} color="emerald" />
        <DataCard title="行为类型数" value={12} icon={BarChart3} color="blue" />
        <DataCard title="平均活动时长" value="180分钟" icon={Clock} color="purple" />
        <DataCard title="丰容参与率" value="92%" icon={Sparkles} color="amber" />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">行为类型分布</h3>
            <PieChartIcon size={20} className="text-gray-400" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={behaviorStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {behaviorStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">每日活动时长统计</h3>
            <BarChart3 size={20} className="text-gray-400" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { day: '周一', 采食: 45, 活动: 30, 休息: 120, 社交: 15 },
                { day: '周二', 采食: 50, 活动: 35, 休息: 110, 社交: 20 },
                { day: '周三', 采食: 48, 活动: 40, 休息: 115, 社交: 18 },
                { day: '周四', 采食: 52, 活动: 45, 休息: 105, 社交: 22 },
                { day: '周五', 采食: 50, 活动: 38, 休息: 112, 社交: 25 },
                { day: '周六', 采食: 55, 活动: 50, 休息: 100, 社交: 30 },
                { day: '周日', 采食: 53, 活动: 48, 休息: 102, 社交: 28 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }} />
                <Legend />
                <Bar dataKey="采食" stackId="a" fill="#22c55e" />
                <Bar dataKey="活动" stackId="a" fill="#3b82f6" />
                <Bar dataKey="休息" stackId="a" fill="#eab308" />
                <Bar dataKey="社交" stackId="a" fill="#ec4899" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">各动物行为活跃度对比</h3>
        <DataTable
          columns={[
            { key: 'animal', title: '动物', render: (row: any) => (
              <div>
                <p className="font-medium text-gray-800">{row.name}</p>
                <p className="text-xs text-gray-500">{row.commonName}</p>
              </div>
            ) },
            { key: 'activityLevel', title: '活跃度评分', render: (row: any) => (
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden max-w-[120px]">
                  <div
                    className="h-full bg-gradient-to-r from-blue-400 to-emerald-500 rounded-full"
                    style={{ width: `${row.activityLevel}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-emerald-600 w-10">{row.activityLevel}</span>
              </div>
            ) },
            { key: 'feedingTime', title: '日均采食(分钟)', align: 'center' },
            { key: 'restTime', title: '日均休息(分钟)', align: 'center' },
            { key: 'socialTime', title: '日均社交(分钟)', align: 'center' },
            { key: 'enrichmentUse', title: '丰容使用率', align: 'center', render: (row: any) => (
              <span className="text-sm font-semibold text-blue-600">{row.enrichmentUse}%</span>
            ) },
            { key: 'abnormalBehavior', title: '异常行为', render: (row: any) => (
              row.abnormalBehavior ? (
                <span className="text-rose-600 text-sm font-medium">{row.abnormalBehavior}</span>
              ) : (
                <span className="text-emerald-600 text-sm font-medium">无</span>
              )
            ) },
          ]}
          data={[
            { id: 'a1', name: '团团', commonName: '大熊猫', activityLevel: 72, feedingTime: 120, restTime: 180, socialTime: 15, enrichmentUse: 85, abnormalBehavior: null },
            { id: 'a2', name: '圆圆', commonName: '大熊猫', activityLevel: 68, feedingTime: 110, restTime: 190, socialTime: 20, enrichmentUse: 80, abnormalBehavior: null },
            { id: 'a3', name: '威武', commonName: '东北虎', activityLevel: 65, feedingTime: 60, restTime: 240, socialTime: 10, enrichmentUse: 60, abnormalBehavior: null },
            { id: 'a5', name: '乐乐', commonName: '黑猩猩', activityLevel: 45, feedingTime: 45, restTime: 280, socialTime: 5, enrichmentUse: 40, abnormalBehavior: '反复踱步' },
            { id: 'a7', name: '壮壮', commonName: '非洲象', activityLevel: 78, feedingTime: 150, restTime: 150, socialTime: 45, enrichmentUse: 90, abnormalBehavior: null },
          ]}
          rowKey="id"
          pagination={false}
        />
      </div>
    </div>
  );

  return (
    <Layout title="行为观察" subtitle="记录动物行为、开展丰容工作、分析行为数据">
      <div className="space-y-6">
        <Tabs tabs={tabs} activeKey={activeTab} onChange={setActiveTab} />

        {activeTab === 'enrichment' && renderEnrichmentTab()}
        {activeTab === 'stereotypic' && renderStereotypicTab()}
        {activeTab === 'analysis' && renderAnalysisTab()}
      </div>
    </Layout>
  );
}
