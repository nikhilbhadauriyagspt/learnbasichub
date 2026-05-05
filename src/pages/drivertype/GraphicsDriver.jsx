import React from 'react';
import { Monitor } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const GraphicsDriver = () => {
  const data = {
    title: 'Graphics Drivers',
    description: 'Graphics drivers help your computer display visuals correctly on your screen. They support resolution, color balance, smooth motion, and overall display behavior.',
    icon: Monitor,
    benefits: [
      { title: 'Clear Display Output', desc: 'Helps your screen show proper resolution, colors, and smooth visuals.', icon: Monitor },
      { title: 'Smooth Visual Experience', desc: 'Supports better motion, transitions, and overall display stability.', icon: Monitor },
      { title: 'Application Support', desc: 'Allows visual-based applications to run correctly on your system.', icon: Monitor },
    ],
    whyItMatters: {
      text: 'A suitable graphics driver helps your system display visuals clearly and ensures smooth interaction between software and your screen.'
    },
    commonSigns: [
      'Screen flickering or lag',
      'Incorrect resolution or scaling',
      'Visual glitches or blur',
      'Display not working as expected'
    ],
    whatItHelpsWith: 'Graphics drivers support display clarity, smooth motion, correct screen behavior, and stable visual performance across daily use.'
  };

  return <DriverPageLayout {...data} />;
};

export default GraphicsDriver;