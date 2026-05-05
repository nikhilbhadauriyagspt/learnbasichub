import React from 'react';
import { Wifi } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const NetworkDriver = () => {
  const data = {
    title: 'Network Drivers',
    description: 'Network drivers help your computer connect to the internet through Wi-Fi or wired connections. They support stable connectivity, smooth data flow, and reliable communication between your system and the network.',
    icon: Wifi,
    benefits: [
      { title: 'Stable Connection', desc: 'Helps your system maintain a consistent internet connection.', icon: Wifi },
      { title: 'Smooth Data Flow', desc: 'Supports proper data transfer between your device and the network.', icon: Wifi },
      { title: 'Reliable Detection', desc: 'Ensures your system recognizes Wi-Fi and wired connections correctly.', icon: Wifi },
    ],
    whyItMatters: {
      text: 'Network drivers help your system communicate with networks and ensure stable internet access across everyday usage.'
    },
    commonSigns: [
      'Internet disconnecting frequently',
      'Wi-Fi or Ethernet not detected',
      'Slow or unstable connection',
      'Network option missing in settings'
    ],
    whatItHelpsWith: 'Network drivers support connection stability, device recognition, data transfer reliability, and smooth communication with the internet.'
  };

  return <DriverPageLayout {...data} />;
};

export default NetworkDriver;