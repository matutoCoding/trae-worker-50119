type StatusType = 'healthy' | 'sick' | 'quarantine' | 'breeding' | 'deceased' | 'pending' | 'completed' | 'skipped' | 'scheduled' | 'in-progress' | 'follow-up' | 'normal' | 'maintenance' | 'cleaning' | 'clean' | 'scheduled-clean' | 'needs-cleaning' | 'active' | 'released' | 'extended' | 'observed' | 'confirmed' | 'failed' | 'ongoing' | 'cancelled';

interface StatusBadgeProps {
  status: StatusType;
  children?: React.ReactNode;
  customLabel?: string;
}

const statusConfig: Record<StatusType, { label: string; className: string }> = {
  healthy: { label: '健康', className: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  sick: { label: '患病', className: 'bg-amber-100 text-amber-700 border-amber-200' },
  quarantine: { label: '检疫中', className: 'bg-blue-100 text-blue-700 border-blue-200' },
  breeding: { label: '繁育中', className: 'bg-rose-100 text-rose-700 border-rose-200' },
  deceased: { label: '死亡', className: 'bg-gray-100 text-gray-700 border-gray-200' },
  pending: { label: '待执行', className: 'bg-amber-100 text-amber-700 border-amber-200' },
  completed: { label: '已完成', className: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  skipped: { label: '已跳过', className: 'bg-gray-100 text-gray-700 border-gray-200' },
  scheduled: { label: '已排期', className: 'bg-blue-100 text-blue-700 border-blue-200' },
  'in-progress': { label: '进行中', className: 'bg-amber-100 text-amber-700 border-amber-200' },
  'follow-up': { label: '需复查', className: 'bg-purple-100 text-purple-700 border-purple-200' },
  normal: { label: '正常', className: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  maintenance: { label: '维护中', className: 'bg-amber-100 text-amber-700 border-amber-200' },
  cleaning: { label: '清洁中', className: 'bg-blue-100 text-blue-700 border-blue-200' },
  clean: { label: '已清洁', className: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  'scheduled-clean': { label: '待清洁', className: 'bg-amber-100 text-amber-700 border-amber-200' },
  'needs-cleaning': { label: '需清洁', className: 'bg-rose-100 text-rose-700 border-rose-200' },
  active: { label: '隔离中', className: 'bg-blue-100 text-blue-700 border-blue-200' },
  released: { label: '已解除', className: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  extended: { label: '已延长', className: 'bg-amber-100 text-amber-700 border-amber-200' },
  observed: { label: '观察中', className: 'bg-amber-100 text-amber-700 border-amber-200' },
  confirmed: { label: '已确认', className: 'bg-blue-100 text-blue-700 border-blue-200' },
  failed: { label: '失败', className: 'bg-rose-100 text-rose-700 border-rose-200' },
  ongoing: { label: '进行中', className: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  cancelled: { label: '已取消', className: 'bg-gray-100 text-gray-700 border-gray-200' },
};

export default function StatusBadge({ status, children, customLabel }: StatusBadgeProps) {
  const config = statusConfig[status] || { label: status, className: 'bg-gray-100 text-gray-700 border-gray-200' };
  
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${config.className}`}>
      {customLabel || children || config.label}
    </span>
  );
}
