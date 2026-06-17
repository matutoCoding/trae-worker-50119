import { NavLink } from 'react-router-dom';
import { PawPrint, UtensilsCrossed, Heart, Baby, Home, Eye, GraduationCap, Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { path: '/', icon: PawPrint, label: '动物档案' },
  { path: '/feeding', icon: UtensilsCrossed, label: '饲喂管理' },
  { path: '/health', icon: Heart, label: '健康监测' },
  { path: '/breeding', icon: Baby, label: '繁育记录' },
  { path: '/enclosure', icon: Home, label: '笼舍环境' },
  { path: '/behavior', icon: Eye, label: '行为观察' },
  { path: '/education', icon: GraduationCap, label: '科普展示' },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`h-screen bg-gradient-to-b from-emerald-900 to-emerald-800 text-white transition-all duration-300 flex flex-col ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="p-4 flex items-center justify-between border-b border-emerald-700">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
              <PawPrint size={24} />
            </div>
            <div>
              <h1 className="font-bold text-lg">动物园管理系统</h1>
              <p className="text-xs text-emerald-300">Zoo Management</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center mx-auto">
            <PawPrint size={24} />
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 hover:bg-emerald-700 rounded-lg transition-colors"
        >
          {collapsed ? <Menu size={20} /> : <X size={20} />}
        </button>
      </div>

      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1 px-3">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                    isActive
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                      : 'text-emerald-200 hover:bg-emerald-700/50 hover:text-white'
                  }`
                }
              >
                <item.icon
                  size={22}
                  className="flex-shrink-0 transition-transform group-hover:scale-110"
                />
                {!collapsed && <span className="font-medium">{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-emerald-700">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=keeper"
              alt="用户头像"
              className="w-10 h-10 rounded-full bg-emerald-600"
            />
            <div>
              <p className="font-medium text-sm">张饲养员</p>
              <p className="text-xs text-emerald-300">管理员</p>
            </div>
          </div>
        )}
        {collapsed && (
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=keeper"
            alt="用户头像"
            className="w-10 h-10 rounded-full bg-emerald-600 mx-auto"
          />
        )}
      </div>
    </aside>
  );
}
