import React from 'react';
import styles from './Header.module.scss';

const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <div className={styles['user-profile-placeholder']}></div>
    </header>
  );
};

export default Header;
