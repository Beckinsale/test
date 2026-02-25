import React from 'react';
import styles from './Sidebar.module.scss';
// TODO: import { Monitor, Settings, CreditCard, LogOut } from 'lucide-react';

const Sidebar: React.FC = () => {
  const navItems = [
    { id: 1, icon: 'Monitor', label: 'Монитор парка ТА' },
    { id: 2, icon: 'Settings', label: 'Удаленное управление ТА' },
    { id: 3, icon: 'CreditCard', label: 'Регистрация ТА' },
    { id: 4, icon: 'LogOut', label: 'Вывод ТА из эксплуатации' },
  ];

  const activeItem = 1; // Для демонстрации активного пункта

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}></div>
      <nav>
        <ul className={styles['nav-list']}>
          {navItems.map((item) => (
            <li key={item.id} className={styles['nav-item']}>
              <a
                href="#"
                className={`${styles['nav-link']} ${item.id === activeItem ? styles.active : ''}`}
                title={item.label}
              >
                {/* Здесь можно использовать компонент иконки из Lucide-react */}
                {/* Пример: {item.icon === 'Monitor' && <Monitor size={20} />} */}
                <span style={{ fontSize: '12px', lineHeight: '1' }}>
                  {item.icon}
                </span>{' '}
                {/* Временная заглушка */}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
