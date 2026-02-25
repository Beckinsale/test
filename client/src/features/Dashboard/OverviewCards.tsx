import React from 'react';
import styles from './OverviewCards.module.scss';
import { useVendingMachinesOverview } from '../../api/hooks/useMachines';

const OverviewCards: React.FC = () => {
  const { data, isLoading, isError, error } = useVendingMachinesOverview();

  if (isLoading) {
    return <div className={styles['overview-grid']}>Загрузка обзора...</div>;
  }

  if (isError) {
    return (
      <div className={styles['overview-grid']}>Ошибка: {error?.message}</div>
    );
  }

  if (!data) {
    return (
      <div className={styles['overview-grid']}>Нет данных для обзора.</div>
    );
  }

  return (
    <div className={styles['overview-grid']}>
      <div className={styles.card}>
        <div className={styles['card-title']}>Всего автоматов</div>
        <div className={styles['card-value']}>{data.total}</div>
        {/* <div className={`${styles['card-percentage']} ${styles.positive}`}>+5%</div> */}
      </div>

      <div className={styles.card}>
        <div className={styles['card-title']}>Работающих</div>
        <div className={styles['card-value']}>{data.working}</div>
        {/* <div className={`${styles['card-percentage']} ${styles.positive}`}>+2%</div> */}
      </div>

      <div className={styles.card}>
        <div className={styles['card-title']}>Мало товаров</div>
        <div className={styles['card-value']}>{data.lowSupply}</div>
        {/* <div className={`${styles['card-percentage']} ${styles.negative}`}>-1%</div> */}
      </div>

      <div className={styles.card}>
        <div className={styles['card-title']}>Требует обслуживания</div>
        <div className={styles['card-value']}>{data.needsRepair}</div>
        {/* <div className={`${styles['card-percentage']} ${styles.negative}`}>-1%</div> */}
      </div>
    </div>
  );
};

export default OverviewCards;
