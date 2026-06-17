import type { Animal } from '../../types';
import StatusBadge from '../StatusBadge';
import { useAppStore } from '../../store';
import { Weight, Ruler, Calendar } from 'lucide-react';

interface AnimalCardProps {
  animal: Animal;
  onClick?: () => void;
  selected?: boolean;
}

export default function AnimalCard({ animal, onClick, selected = false }: AnimalCardProps) {
  const getEnclosure = useAppStore((state) => state.getEnclosureById);
  const enclosure = getEnclosure(animal.enclosureId);

  const formatAge = (birthDate: string) => {
    const birth = new Date(birthDate);
    const now = new Date();
    const years = now.getFullYear() - birth.getFullYear();
    const months = now.getMonth() - birth.getMonth();
    if (years > 0) return `${years}岁${months > 0 ? `${months}个月` : ''}`;
    if (months > 0) return `${months}个月`;
    return '不足1个月';
  };

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl overflow-hidden shadow-sm border-2 transition-all duration-300 cursor-pointer hover:shadow-lg hover:-translate-y-1 ${
        selected ? 'border-emerald-500 ring-4 ring-emerald-100' : 'border-transparent hover:border-emerald-200'
      }`}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={animal.photoUrl}
          alt={animal.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute top-3 right-3">
          <StatusBadge status={animal.status} />
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <h3 className="text-white font-bold text-lg">{animal.name}</h3>
          <p className="text-white/80 text-sm">{animal.commonName}</p>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
          <span className={`px-2 py-0.5 rounded-full text-xs ${
            animal.gender === 'male' ? 'bg-blue-50 text-blue-600' : animal.gender === 'female' ? 'bg-rose-50 text-rose-600' : 'bg-gray-50 text-gray-600'
          }`}>
            {animal.gender === 'male' ? '♂ 雄性' : animal.gender === 'female' ? '♀ 雌性' : '未知'}
          </span>
          <span className="text-xs text-gray-400">{animal.bloodline}</span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-gray-50 rounded-lg p-2">
            <Calendar size={14} className="mx-auto text-gray-400 mb-1" />
            <p className="text-xs text-gray-500">年龄</p>
            <p className="text-sm font-medium text-gray-800">{formatAge(animal.birthDate)}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-2">
            <Weight size={14} className="mx-auto text-gray-400 mb-1" />
            <p className="text-xs text-gray-500">体重</p>
            <p className="text-sm font-medium text-gray-800">{animal.weight}kg</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-2">
            <Ruler size={14} className="mx-auto text-gray-400 mb-1" />
            <p className="text-xs text-gray-500">身高</p>
            <p className="text-sm font-medium text-gray-800">{animal.height || '-'}{animal.height ? 'cm' : ''}</p>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-400">
            <span className="text-gray-500">笼舍：</span>{enclosure?.name || '未分配'}
          </p>
        </div>
      </div>
    </div>
  );
}
