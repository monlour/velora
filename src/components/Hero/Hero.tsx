import Button from '../Button/Button';
import Badge from '../Badge/Badge';
import PlusIcon from '../../assets/icons/plus.svg?react';
import ArrowDownIcon from '../../assets/icons/arrow-down.svg?react';
import NavigationArrowIcon from '../../assets/icons/navigation-arrow.svg?react';
import heroImage from '../../assets/images/hero.webp';
import clsx from 'clsx';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={clsx(styles.root, 'container')}>
      <div className={styles.inner}>
        <div className={styles.info}>
          <ul className={styles.meta}>
            <li className={styles.metaItem}>Event calendar</li>
            <li className={styles.metaItem}>Amsterdam</li>
            <li className={styles.metaItem}>Weekend</li>
          </ul>
          <h1 className={styles.title}>The city feels closer together</h1>
          <p className={styles.description}>
            Weekend bike rides for everyone. Choose a route based on date,
            distance, and pace – no registration required
          </p>
          <div className={styles.actions}>
            <Button icon={<PlusIcon />}>Add route</Button>
            <Button variant="ghost" icon={<ArrowDownIcon />}>
              Watch races
            </Button>
          </div>
          <dl className={styles.stats}>
            <div className={styles.statItem}>
              <dt className={styles.label}>nearest</dt>
              <dd className={styles.value}>3</dd>
            </div>
            <div className={styles.statItem}>
              <dt className={styles.label}>kilometers</dt>
              <dd className={styles.value}>18–52</dd>
            </div>
            <div className={styles.statItem}>
              <dt className={styles.label}>local</dt>
              <dd className={styles.value}>in this browser</dd>
            </div>
          </dl>
        </div>
        <div className={styles.media}>
          <img
            className={styles.image}
            src={heroImage}
            width={2000}
            height={1125}
            alt=""
          />
          <div className={styles.badgeWrapper}>
            <Badge
              variant="accent"
              icon={<NavigationArrowIcon />}
              suffix="August 29"
            >
              Next start
            </Badge>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
