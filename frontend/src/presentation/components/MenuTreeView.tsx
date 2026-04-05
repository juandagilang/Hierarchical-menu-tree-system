'use client';

import { memo, useState } from 'react';
import { Menu } from '@/domain/entities';

interface MenuTreeViewProps {
  menus: Menu[];
  selectedMenu: Menu | null;
  onSelectMenu: (menu: Menu) => void;
  onAddChild?: (parentId: string) => void;
}

interface TreeNodeProps {
  menu: Menu;
  level: number;
  selectedMenu: Menu | null;
  onSelectMenu: (menu: Menu) => void;
  onAddChild?: (parentId: string) => void;
  isLast: boolean;
  parentIsLast: boolean[];
}

const FolderIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M10 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V8C22 6.9 21.1 6 20 6H12L10 4Z" />
  </svg>
);

const StkIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 18 18" fill="currentColor">
    <path d="M5.5 7.5H2C1.45 7.5 0.979167 7.30417 0.5875 6.9125C0.195833 6.52083 0 6.05 0 5.5V2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0H5.5C6.05 0 6.52083 0.195833 6.9125 0.5875C7.30417 0.979167 7.5 1.45 7.5 2V5.5C7.5 6.05 7.30417 6.52083 6.9125 6.9125C6.52083 7.30417 6.05 7.5 5.5 7.5ZM2 5.5H5.5V2H2V5.5ZM5.5 18H2C1.45 18 0.979167 17.8042 0.5875 17.4125C0.195833 17.0208 0 16.55 0 16V12.5C0 11.95 0.195833 11.4792 0.5875 11.0875C0.979167 10.6958 1.45 10.5 2 10.5H5.5C6.05 10.5 6.52083 10.6958 6.9125 11.0875C7.30417 11.4792 7.5 11.95 7.5 12.5V16C7.5 16.55 7.30417 17.0208 6.9125 17.4125C6.52083 17.8042 6.05 18 5.5 18ZM2 16H5.5V12.5H2V16ZM16 7.5H12.5C11.95 7.5 11.4792 7.30417 11.0875 6.9125C10.6958 6.52083 10.5 6.05 10.5 5.5V2C10.5 1.45 10.6958 0.979167 11.0875 0.5875C11.4792 0.195833 11.95 0 12.5 0H16C16.55 0 17.0208 0.195833 17.4125 0.5875C17.8042 0.979167 18 1.45 18 2V5.5C18 6.05 17.8042 6.52083 17.4125 6.9125C17.0208 7.30417 16.55 7.5 16 7.5ZM12.5 5.5H16V2H12.5V5.5ZM16 18H12.5C11.95 18 11.4792 17.8042 11.0875 17.4125C10.6958 17.0208 10.5 16.55 10.5 16V12.5C10.5 11.95 10.6958 11.4792 11.0875 11.0875C11.4792 10.6958 11.95 10.5 12.5 10.5H16C16.55 10.5 17.0208 10.6958 17.4125 11.0875C17.8042 11.4792 18 11.95 18 12.5V16C18 16.55 17.8042 17.0208 17.4125 17.4125C17.0208 17.8042 16.55 18 16 18ZM12.5 16H16V12.5H12.5V16Z" />
  </svg>
);

const TreeNode = memo(function TreeNode({
  menu,
  level,
  selectedMenu,
  onSelectMenu,
  onAddChild,
  isLast,
  parentIsLast,
}: TreeNodeProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const hasChildren = menu.children && menu.children.length > 0;
  const isSelected = selectedMenu?.id === menu.id;

  const lineColor = isSelected ? 'bg-white/40' : 'bg-gray-300 dark:bg-gray-400';

  return (
    <div>
      <div
        className={`
          group relative flex items-center py-1.5 transition-all duration-200
          ${isSelected ? 'bg-[#2563EB] text-white' : ''}
        `}
        style={{ paddingLeft: level === 0 ? '8px' : `${level * 24}px` }}
        onClick={() => onSelectMenu(menu)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Render vertical lines from ancestors - only if not last */}
        {parentIsLast.map((isAncestorLast, ancestorLevel) => (
          !isAncestorLast && (
            <div
              key={`ancestor-line-${ancestorLevel}`}
              className={`absolute w-[2px] ${lineColor}`}
              style={{
                left: `${(ancestorLevel + 1) * 24 - 12}px`,
                top: 0,
                bottom: 0,
              }}
            />
          )
        ))}

        {/* L-Shape Tree Lines for current level */}
        {level > 0 && (
          <>
            {/* Vertical line - always draw for level > 0 (connects to children or siblings below) */}
            <div
              className={`absolute top-0 w-[2px] ${lineColor}`}
              style={{
                left: `${level * 24 - 12}px`,
                height: '50%',
              }}
            />
            {/* Horizontal line */}
            <div
              className={`absolute h-[2px] ${lineColor}`}
              style={{
                left: `${level * 24 - 12}px`,
                width: '16px',
                top: '50%',
              }}
            />
          </>
        )}

        {/* Toggle Chevron */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (hasChildren) setIsExpanded(!isExpanded);
          }}
          className={`w-4 h-4 flex items-center justify-center flex-shrink-0 mr-1 ${hasChildren ? 'cursor-pointer' : 'cursor-default'}`}
        >
          {hasChildren ? (
            <svg
              className={`w-3 h-3 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''} ${isSelected ? 'text-white' : 'text-gray-400'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          ) : (
            <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white/70' : 'bg-gray-400 dark:bg-gray-500'}`} />
          )}
        </button>

        {/* Icon */}
        <div className={`mr-2 ${isSelected ? 'text-white' : 'text-gray-500'}`}>
          {hasChildren ? (
            <FolderIcon className="w-4 h-4" />
          ) : (
            <StkIcon className="w-3.5 h-3.5" />
          )}
        </div>

        {/* Label */}
        <span className={`text-sm font-medium flex-1 truncate ${isSelected ? 'text-white' : 'text-gray-700 dark:text-gray-200'}`}>
          {menu.name}
        </span>

        {/* Hover Action - Add Child */}
        {onAddChild && isHovered && !isSelected && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddChild(menu.id);
            }}
            className="p-1 rounded hover:bg-blue-100 text-blue-600"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        )}
      </div>

      {hasChildren && isExpanded && (
        <div>
          {menu.children!.map((child, index) => (
            <TreeNode
              key={child.id}
              menu={child}
              level={level + 1}
              selectedMenu={selectedMenu}
              onSelectMenu={onSelectMenu}
              onAddChild={onAddChild}
              isLast={index === menu.children!.length - 1}
              parentIsLast={[...parentIsLast, isLast]}
            />
          ))}
        </div>
      )}
    </div>
  );
});

export function MenuTreeView({ menus, selectedMenu, onSelectMenu, onAddChild }: MenuTreeViewProps) {
  return (
    <div className="py-2">
      {menus.map((menu, index) => (
        <TreeNode
          key={menu.id}
          menu={menu}
          level={0}
          selectedMenu={selectedMenu}
          onSelectMenu={onSelectMenu}
          onAddChild={onAddChild}
          isLast={index === menus.length - 1}
          parentIsLast={[]}
        />
      ))}
    </div>
  );
}