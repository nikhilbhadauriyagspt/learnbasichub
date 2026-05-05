import React from 'react';
import { Monitor } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const MonitorDriver = () => {
  const data = {
    title: 'Monitor Drivers',
    description: 'Monitor drivers help your computer understand your display’s capabilities, including resolution, refresh behavior, and color output. They support clear visuals and consistent screen performance.',
    icon: Monitor,
    benefits: [
      { title: 'Clear Display Settings', desc: 'Helps your system use the correct screen resolution and display format.', icon: Monitor },
      { title: 'Smooth Screen Output', desc: 'Supports stable refresh behavior for a smoother viewing experience.', icon: Monitor },
      { title: 'Color Balance', desc: 'Ensures colors appear natural and consistent on your screen.', icon: Monitor },
    ],
    whyItMatters: {
      text: 'Monitor drivers help your system correctly display visuals by matching your screen’s supported settings with your computer output.'
    },
    commonSigns: [
      'Blurry or incorrect resolution',
      'Colors appearing faded or off',
      'Screen flickering or unstable output',
      'Display settings not showing correctly'
    ],
     whatItHelpsWith: 'Monitor drivers support accurate resolution, stable display output, proper color behavior, and smoother overall screen performance.'
  };

  return <DriverPageLayout {...data} />;
};

export default MonitorDriver;