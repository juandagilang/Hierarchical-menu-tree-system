'use client';

import { useState } from 'react';

interface MenuItem {
  name: string;
  icon?: string;
  submenu?: MenuItem[];
}

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  activeMenu: string;
  onMenuClick: (menuName: string) => void;
}

const menus: MenuItem[] = [
  {
    name: 'System',
    icon: 'folder',
    submenu: [
      { name: 'System Code', icon: 'stk' },
      { name: 'Properties', icon: 'stk' },
      { name: 'Menus', icon: 'stk' },
      { name: 'APIList', icon: 'stk' },
    ],
  },
  { name: 'Users & Group', icon: 'folder' },
  { name: 'Competition', icon: 'folder' },
];

function FolderIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V8C22 6.9 21.1 6 20 6H12L10 4Z" fill="currentColor" />
    </svg>
  );
}

function StkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5.5 7.5H2C1.45 7.5 0.979167 7.30417 0.5875 6.9125C0.195833 6.52083 0 6.05 0 5.5V2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0H5.5C6.05 0 6.52083 0.195833 6.9125 0.5875C7.30417 0.979167 7.5 1.45 7.5 2V5.5C7.5 6.05 7.30417 6.52083 6.9125 6.9125C6.52083 7.30417 6.05 7.5 5.5 7.5ZM2 5.5H5.5V2H2V5.5ZM5.5 18H2C1.45 18 0.979167 17.8042 0.5875 17.4125C0.195833 17.0208 0 16.55 0 16V12.5C0 11.95 0.195833 11.4792 0.5875 11.0875C0.979167 10.6958 1.45 10.5 2 10.5H5.5C6.05 10.5 6.52083 10.6958 6.9125 11.0875C7.30417 11.4792 7.5 11.95 7.5 12.5V16C7.5 16.55 7.30417 17.0208 6.9125 17.4125C6.52083 17.8042 6.05 18 5.5 18ZM2 16H5.5V12.5H2V16ZM16 7.5H12.5C11.95 7.5 11.4792 7.30417 11.0875 6.9125C10.6958 6.52083 10.5 6.05 10.5 5.5V2C10.5 1.45 10.6958 0.979167 11.0875 0.5875C11.4792 0.195833 11.95 0 12.5 0H16C16.55 0 17.0208 0.195833 17.4125 0.5875C17.8042 0.979167 18 1.45 18 2V5.5C18 6.05 17.8042 6.52083 17.4125 6.9125C17.0208 7.30417 16.55 7.5 16 7.5ZM12.5 5.5H16V2H12.5V5.5ZM16 18H12.5C11.95 18 11.4792 17.8042 11.0875 17.4125C10.6958 17.0208 10.5 16.55 10.5 16V12.5C10.5 11.95 10.6958 11.4792 11.0875 11.0875C11.4792 10.6958 11.95 10.5 12.5 10.5H16C16.55 10.5 17.0208 10.6958 17.4125 11.0875C17.8042 11.4792 18 11.95 18 12.5V16C18 16.55 17.8042 17.0208 17.4125 17.4125C17.0208 17.8042 16.55 18 16 18ZM12.5 16H16V12.5H12.5V16Z" fill="currentColor" />
    </svg>
  );
}

function MenuOpenIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 18V16H16V18H3ZM19.6 17L14.6 12L19.6 7L21 8.4L17.4 12L21 15.6L19.6 17ZM3 13V11H13V13H3ZM3 8V6H16V8H3Z" fill="currentColor" />
    </svg>
  );
}

export function Sidebar({ isOpen, onToggle, activeMenu, onMenuClick }: SidebarProps) {
  const [expandedMenus, setExpandedMenus] = useState<Set<string>>(new Set(['System']));

  const toggleExpand = (menuName: string) => {
    setExpandedMenus(prev => {
      const newSet = new Set<string>();
      if (!prev.has(menuName)) {
        newSet.add(menuName);
      }
      return newSet;
    });
  };

  const isActive = (menuName: string) => activeMenu === menuName;

  const isParentOfActive = (menu: typeof menus[0]) => {
    if (!menu.submenu) return false;
    return menu.submenu.some(sub => activeMenu === sub.name);
  };

  const isExpanded = (menuName: string) => expandedMenus.has(menuName);

  return (
    <aside
      className={`fixed left-3 top-0 h-full rounded-2xl transition-all duration-300 z-50 ${
        isOpen ? 'w-72' : 'w-20'
      }`}
      style={{ backgroundColor: '#0051AF' }}
    >
      <div className="flex flex-col h-full rounded-r-2xl overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <img src="/stk-logo.svg" alt="STK Logo" className="w-8 h-8 flex-shrink-0" />
            {isOpen && (
              <div className="flex flex-col leading-tight">
                <span className="text-white font-semibold text-sm">Solusi</span>
                <span className="text-white font-semibold text-sm">Teknologi</span>
                <span className="text-white font-semibold text-sm">Kreasi</span>
              </div>
            )}
          </div>
          <button
            onClick={onToggle}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <MenuOpenIcon className={`w-5 h-5 text-white transition-transform ${isOpen ? '' : 'rotate-180'}`} />
          </button>
        </div>

        <div className="flex-1 py-4 overflow-y-auto">
          {menus.map((menu) => (
            <div key={menu.name}>
              <div className="px-2">
                <button
                  onClick={() => {
                    if (menu.submenu) {
                      onMenuClick(menu.name);
                      toggleExpand(menu.name);
                    } else {
                      onMenuClick(menu.name);
                      setExpandedMenus(new Set<string>());
                    }
                  }}
                  className={`w-full rounded-t-lg flex items-center gap-2 px-4 py-4 transition-colors ${
                    isActive(menu.name) || isParentOfActive(menu) ? 'text-white font-medium' : 'text-white' 
                  }`}
                  style={isActive(menu.name) || isParentOfActive(menu) ? { backgroundColor: '#045FC8' } : {}}
                >
                  <span className={`flex-shrink-0 w-5 h-5 ${isActive(menu.name) ? 'text-white' : 'text-white'}`}>
                    {menu.icon === 'folder' && <FolderIcon className="w-5 h-5" />}
                  </span>
                  {isOpen && (
                    <>
                      <span className="flex-1 text-left text-sm">{menu.name}</span>
                      {menu.submenu && (
                        <svg
                          className={`w-4 h-4 transition-transform ${isExpanded(menu.name) ? 'rotate-180' : ''}`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      )}
                    </>
                  )}
                </button>

                {isOpen && menu.submenu && isExpanded(menu.name) && (
                  <div 
                    className="rounded-lg  overflow-hidden -mt-1"
                    style={{ backgroundColor: isParentOfActive(menu) ? '#045FC8' : '#045FC8' }}
                  >
                    {menu.submenu.map((submenu) => ( 
                      <button
                        key={submenu.name}
                        onClick={() => onMenuClick(submenu.name)}
                        className={`w-full rounded-lg flex items-center gap-3 px-8 py-3 transition-colors ${
                          isActive(submenu.name) ? 'text-black-900 font-medium' : 'text-white/80'
                        }`}
                        style={isActive(submenu.name) ? { backgroundColor: '#ffffff' } : {}}
                      >
                        <span className={`flex-shrink-0 w-4 h-4 ${isActive(submenu.name) ? 'text-blue-900' : 'text-white/80'}`}>
                          <StkIcon className="w-4 h-4" />
                        </span>
                        <span className="text-sm">{submenu.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}