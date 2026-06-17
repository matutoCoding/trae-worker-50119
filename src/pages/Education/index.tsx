import { useState } from 'react';
import Layout from '../../components/Layout';
import DataCard from '../../components/DataCard';
import Tabs from '../../components/Tabs';
import DataTable from '../../components/DataTable';
import StatusBadge from '../../components/StatusBadge';
import { useAppStore } from '../../store';
import { Calendar, Users, BookOpen, Plus, Clock, MapPin, User, Star, ChevronRight, Video, FileText } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const tabs = [
  { key: 'schedule', label: '讲解排班', icon: <Calendar size={16} /> },
  { key: 'interaction', label: '参观互动', icon: <Users size={16} /> },
  { key: 'materials', label: '科普资料', icon: <BookOpen size={16} /> },
];

const eventTypeLabels: Record<string, string> = {
  tour: '游览讲解',
  feeding: '喂食体验',
  talk: '科普讲座',
  workshop: '互动工作坊',
};

const eventTypeColors: Record<string, string> = {
  tour: 'bg-blue-100 text-blue-600',
  feeding: 'bg-emerald-100 text-emerald-600',
  talk: 'bg-purple-100 text-purple-600',
  workshop: 'bg-amber-100 text-amber-600',
};

export default function Education() {
  const { educationEvents, animals } = useAppStore();
  const [activeTab, setActiveTab] = useState('schedule');

  const getAnimalNames = (animalIds?: string[]) => {
    if (!animalIds || animalIds.length === 0) return '-';
    return animalIds.map(id => {
      const animal = animals.find(a => a.id === id);
      return animal ? animal.name : '';
    }).filter(Boolean).join('、');
  };

  const renderScheduleTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-6">
        <DataCard title="本周活动总数" value={educationEvents.length} icon={Calendar} color="emerald" />
        <DataCard title="预约总人数" value={educationEvents.reduce((sum, e) => sum + e.currentParticipants, 0)} icon={Users} color="blue" />
        <DataCard title="讲解专员" value={3} icon={User} color="purple" />
        <DataCard title="满意度" value="98%" icon={Star} color="amber" />
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">科普讲解排班表</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors">
            <Plus size={16} />
            新增活动
          </button>
        </div>

        <div className="mb-6">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-sm text-gray-500">活动类型筛选：</span>
            {['全部', '游览讲解', '喂食体验', '科普讲座', '互动工作坊'].map((type, idx) => (
              <button
                key={idx}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  idx === 0
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <DataTable
          columns={[
            { key: 'title', title: '活动名称', render: (row: any) => (
              <div>
                <p className="font-medium text-gray-800">{row.title}</p>
                <p className="text-xs text-gray-500">{row.targetAudience || '全年龄段'}</p>
              </div>
            ) },
            { key: 'type', title: '活动类型', render: (row: any) => (
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${eventTypeColors[row.type]}`}>
                {eventTypeLabels[row.type]}
              </span>
            ) },
            { key: 'date', title: '日期时间', render: (row: any) => (
              <div>
                <p className="text-sm text-gray-800">{row.date}</p>
                <p className="text-xs text-gray-500">{row.startTime} - {row.endTime}</p>
              </div>
            ) },
            { key: 'guide', title: '讲解专员', render: (row: any) => (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                  <User size={14} className="text-emerald-600" />
                </div>
                <span className="text-sm text-gray-700">{row.guideName}</span>
              </div>
            ) },
            { key: 'location', title: '地点', render: (row: any) => (
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <MapPin size={14} className="text-gray-400" />
                {row.location}
              </div>
            ) },
            { key: 'animals', title: '涉及动物', render: (row: any) => (
              <span className="text-sm text-gray-600">{getAnimalNames(row.animalIds)}</span>
            ) },
            { key: 'participants', title: '报名情况', align: 'center', render: (row: any) => (
              <div>
                <div className="flex items-center justify-center gap-1 text-sm">
                  <span className="font-semibold text-emerald-600">{row.currentParticipants}</span>
                  <span className="text-gray-400">/</span>
                  <span className="text-gray-500">{row.maxParticipants}</span>
                </div>
                <div className="h-1.5 w-24 mx-auto mt-1 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
                    style={{ width: `${(row.currentParticipants / row.maxParticipants) * 100}%` }}
                  />
                </div>
              </div>
            ) },
            { key: 'status', title: '状态', render: (row: any) => (
              <StatusBadge status={
                row.status === 'scheduled' ? 'scheduled' :
                row.status === 'ongoing' ? 'breeding' :
                row.status === 'completed' ? 'normal' : 'sick'
              } customLabel={
                row.status === 'scheduled' ? '待开始' :
                row.status === 'ongoing' ? '进行中' :
                row.status === 'completed' ? '已完成' : '已取消'
              } />
            ) },
            { key: 'action', title: '操作', align: 'center', render: (row: any) => (
              <div className="flex items-center justify-center gap-2">
                <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">详情</button>
                {row.status === 'scheduled' && (
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">编辑</button>
                )}
              </div>
            ) },
          ]}
          data={educationEvents}
          rowKey="id"
        />
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">本周活动统计</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[
              { day: '周一', 游览讲解: 2, 喂食体验: 1, 科普讲座: 0, 互动工作坊: 0 },
              { day: '周二', 游览讲解: 2, 喂食体验: 2, 科普讲座: 1, 互动工作坊: 0 },
              { day: '周三', 游览讲解: 3, 喂食体验: 1, 科普讲座: 0, 互动工作坊: 1 },
              { day: '周四', 游览讲解: 2, 喂食体验: 2, 科普讲座: 1, 互动工作坊: 0 },
              { day: '周五', 游览讲解: 3, 喂食体验: 3, 科普讲座: 0, 互动工作坊: 1 },
              { day: '周六', 游览讲解: 5, 喂食体验: 4, 科普讲座: 2, 互动工作坊: 2 },
              { day: '周日', 游览讲解: 5, 喂食体验: 4, 科普讲座: 2, 互动工作坊: 1 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }} />
              <Bar dataKey="游览讲解" fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="喂食体验" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="科普讲座" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="互动工作坊" fill="#eab308" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderInteractionTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-6">
        <DataCard title="今日互动活动" value={4} icon={Users} color="emerald" />
        <DataCard title="参与人数" value={85} icon={Star} color="blue" />
        <DataCard title="热门活动" value="长颈鹿喂食" icon={Star} color="amber" />
        <DataCard title="待审核申请" value={3} icon={Clock} color="rose" />
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">热门互动活动</h3>
        <div className="grid grid-cols-3 gap-6">
          {[
            {
              title: '大熊猫喂食体验',
              image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=' + encodeURIComponent('giant panda eating bamboo from visitor hand, zoo feeding experience') + '&image_size=square_hd',
              animal: '团团、圆圆',
              time: '每日 10:00-10:30',
              price: '¥88',
              rating: 4.9,
              participants: 256,
              description: '亲手喂食大熊猫，了解它们的饮食习惯',
            },
            {
              title: '长颈鹿喂食体验',
              image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=' + encodeURIComponent('giraffe eating leaves from visitor hand, zoo feeding platform') + '&image_size=square_hd',
              animal: '圆圆',
              time: '每日 14:00-14:30',
              price: '¥68',
              rating: 4.8,
              participants: 189,
              description: '近距离接触长颈鹿，感受它长长的舌头',
            },
            {
              title: '象宝宝见面会',
              image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=' + encodeURIComponent('baby african elephant with visitors, zoo interaction') + '&image_size=square_hd',
              animal: '小花',
              time: '每日 11:00-11:30',
              price: '¥58',
              rating: 4.9,
              participants: 312,
              description: '探望可爱的象宝宝，了解大象成长过程',
            },
          ].map((activity, idx) => (
            <div key={idx} className="border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-all group">
              <div className="h-48 overflow-hidden">
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h4 className="font-semibold text-gray-800 mb-2">{activity.title}</h4>
                <p className="text-sm text-gray-500 mb-3">{activity.description}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">涉及动物</span>
                    <span className="text-gray-700">{activity.animal}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">活动时间</span>
                    <span className="text-gray-700">{activity.time}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">参与人数</span>
                    <span className="text-gray-700">{activity.participants}人</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-amber-500 fill-amber-500" />
                    <span className="text-sm font-semibold text-gray-800">{activity.rating}</span>
                  </div>
                  <span className="text-lg font-bold text-emerald-600">{activity.price}</span>
                </div>
                <button className="w-full mt-4 py-2.5 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors font-medium">
                  立即预约
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">参观互动预约申请</h3>
          <DataTable
            columns={[
              { key: 'visitor', title: '申请人', render: (row: any) => (
                <div>
                  <p className="font-medium text-gray-800">{row.visitor}</p>
                  <p className="text-xs text-gray-500">{row.phone}</p>
                </div>
              ) },
              { key: 'activity', title: '预约活动' },
              { key: 'date', title: '预约日期' },
              { key: 'count', title: '人数', align: 'center' },
              { key: 'status', title: '状态', render: (row: any) => (
                <StatusBadge status={
                  row.status === 'pending' ? 'scheduled' :
                  row.status === 'approved' ? 'normal' : 'sick'
                } customLabel={
                  row.status === 'pending' ? '待审核' :
                  row.status === 'approved' ? '已通过' : '已拒绝'
                } />
              ) },
              { key: 'action', title: '操作', align: 'center', render: (row: any) => (
                row.status === 'pending' ? (
                  <div className="flex items-center justify-center gap-2">
                    <button className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded text-xs font-medium hover:bg-emerald-100">通过</button>
                    <button className="px-2 py-1 bg-rose-50 text-rose-600 rounded text-xs font-medium hover:bg-rose-100">拒绝</button>
                  </div>
                ) : (
                  <button className="text-gray-500 text-sm">详情</button>
                )
              ) },
            ]}
            data={[
              { id: 1, visitor: '张先生', phone: '138****8001', activity: '大熊猫喂食体验', date: '2026-06-18', count: 2, status: 'pending' },
              { id: 2, visitor: '李女士', phone: '139****8002', activity: '长颈鹿喂食体验', date: '2026-06-18', count: 3, status: 'pending' },
              { id: 3, visitor: '王小朋友', phone: '137****8003', activity: '象宝宝见面会', date: '2026-06-19', count: 4, status: 'pending' },
              { id: 4, visitor: '赵先生', phone: '136****8004', activity: '动物行为观察课堂', date: '2026-06-19', count: 2, status: 'approved' },
            ]}
            rowKey="id"
            pagination={false}
          />
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">参观者满意度趋势</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={[
                { week: '第1周', 满意度: 92 },
                { week: '第2周', 满意度: 94 },
                { week: '第3周', 满意度: 93 },
                { week: '第4周', 满意度: 96 },
                { week: '第5周', 满意度: 95 },
                { week: '第6周', 满意度: 97 },
                { week: '第7周', 满意度: 98 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="week" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} domain={[80, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }} />
                <Line type="monotone" dataKey="满意度" stroke="#22c55e" strokeWidth={3} dot={{ fill: '#22c55e', strokeWidth: 2, r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMaterialsTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-6">
        <DataCard title="科普资料总数" value={48} icon={BookOpen} color="emerald" />
        <DataCard title="视频资料" value={16} icon={Video} color="blue" />
        <DataCard title="图文资料" value={32} icon={FileText} color="purple" />
        <DataCard title="本月新增" value={6} icon={Plus} color="amber" />
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">科普资料库</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors">
            <Plus size={16} />
            上传资料
          </button>
        </div>

        <div className="mb-6">
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">分类筛选：</span>
            {['全部', '动物科普', '饲养知识', '保护宣传', '研学课程'].map((category, idx) => (
              <button
                key={idx}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  idx === 0
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {[
            { title: '大熊猫的生活习性', type: '图文', category: '动物科普', author: '陈科普专员', date: '2026-06-15', views: 1256, downloads: 89, icon: '📖' },
            { title: '东北虎的保护现状', type: '视频', category: '保护宣传', author: '李兽医', date: '2026-06-10', views: 2341, downloads: 156, icon: '🎬' },
            { title: '黑猩猩的社会行为', type: '图文', category: '动物科普', author: '王繁育专家', date: '2026-06-08', views: 987, downloads: 67, icon: '📚' },
            { title: '非洲象的饲养管理', type: '图文', category: '饲养知识', author: '张饲养员', date: '2026-06-05', views: 567, downloads: 45, icon: '📝' },
            { title: '动物丰容工作指南', type: '图文', category: '饲养知识', author: '张饲养员', date: '2026-06-01', views: 432, downloads: 78, icon: '🧩' },
            { title: '夜行动物探秘', type: '视频', category: '动物科普', author: '陈科普专员', date: '2026-05-28', views: 3456, downloads: 234, icon: '🌙' },
            { title: '珍稀动物保护课程', type: '图文', category: '研学课程', author: '赵管理员', date: '2026-05-25', views: 789, downloads: 123, icon: '🎓' },
            { title: '野生动物疫病预防', type: '图文', category: '饲养知识', author: '李兽医', date: '2026-05-20', views: 654, downloads: 89, icon: '💉' },
          ].map((material, idx) => (
            <div key={idx} className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-gray-100 hover:shadow-md transition-all cursor-pointer group">
              <div className="flex items-start justify-between mb-3">
                <div className="text-3xl">{material.icon}</div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  material.type === '视频' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'
                }`}>
                  {material.type}
                </span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2 group-hover:text-emerald-600 transition-colors line-clamp-2">
                {material.title}
              </h4>
              <div className="space-y-1.5 mb-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">分类</span>
                  <span className="text-gray-600">{material.category}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">作者</span>
                  <span className="text-gray-600">{material.author}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">浏览/下载</span>
                  <span className="text-gray-600">{material.views}/{material.downloads}</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>{material.date}</span>
                <ChevronRight size={14} className="group-hover:text-emerald-600 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">科普资料分类统计</h3>
        <div className="grid grid-cols-5 gap-4">
          {[
            { name: '动物科普', count: 18, color: 'bg-emerald-500', icon: '🦁' },
            { name: '饲养知识', count: 12, color: 'bg-blue-500', icon: '🍎' },
            { name: '保护宣传', count: 8, color: 'bg-amber-500', icon: '🌍' },
            { name: '研学课程', count: 6, color: 'bg-purple-500', icon: '🎓' },
            { name: '其他', count: 4, color: 'bg-gray-500', icon: '📦' },
          ].map((category, idx) => (
            <div key={idx} className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 text-center border border-gray-100">
              <div className="text-3xl mb-2">{category.icon}</div>
              <p className="font-medium text-gray-800 mb-1">{category.name}</p>
              <p className="text-2xl font-bold text-gray-800 mb-2">{category.count}</p>
              <div className={`h-1.5 w-full ${category.color} rounded-full`} />
              <button className="mt-3 text-sm text-emerald-600 hover:text-emerald-700 font-medium flex items-center justify-center gap-1 w-full">
                查看全部 <ChevronRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <Layout title="科普展示" subtitle="管理科普讲解、参观互动和科普教育资料">
      <div className="space-y-6">
        <Tabs tabs={tabs} activeKey={activeTab} onChange={setActiveTab} />

        {activeTab === 'schedule' && renderScheduleTab()}
        {activeTab === 'interaction' && renderInteractionTab()}
        {activeTab === 'materials' && renderMaterialsTab()}
      </div>
    </Layout>
  );
}
