import type {ReactElement} from 'react';
import clsx from 'clsx';
import styles from './Badge.module.css';

type BadgeVariant = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
type BadgeProps = {
  children: string;
  icon: ReactElement;
  variant?: BadgeVariant;
  suffix?: string;
};

const Badge = ({children, icon, variant = 'neutral', suffix}: BadgeProps) => {
  return (
    <span
      className={clsx(styles.root, {
        [styles.neutralVariant]: variant === 'neutral',
        [styles.accentVariant]: variant === 'accent',
        [styles.successVariant]: variant === 'success',
        [styles.warningVariant]: variant === 'warning',
        [styles.dangerVariant]: variant === 'danger',
        [styles.md]: variant === 'neutral' || variant === 'accent',
        [styles.sm]: variant !== 'neutral' && variant !== 'accent',
      })}
    >
      <span className={styles.iconWrapper}>{icon}</span>
      <span className={styles.text}>{children}</span>
      {suffix && <span className={styles.suffix}>{suffix}</span>}
    </span>
  );
};

export default Badge;
