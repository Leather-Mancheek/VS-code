import React, { useState, useEffect } from "react";
import styles from './clock.module.css';

const Clock = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.clock}>
      <div className={styles.clock}>
        {time}
      </div>
    </div>
  );
};

export default Clock;