import React from 'react';
import { Usb } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const USBDriver = () => {
  const data = {
    title: 'USB Drivers',
    description: 'USB drivers help your computer communicate with external devices such as flash drives, keyboards, webcams, and other accessories. They support proper connection, data transfer, and device functionality.',
    icon: Usb,
    benefits: [
      { title: 'Device Connection', desc: 'Helps your system detect and connect USB devices correctly.', icon: Usb },
      { title: 'Data Transfer', desc: 'Supports smooth transfer of files between devices.', icon: Usb },
      { title: 'Power Delivery', desc: 'Allows connected devices to receive proper power from USB ports.', icon: Usb },
    ],
    whyItMatters: {
      text: 'USB drivers help your system manage external devices and ensure they work properly when connected.'
    },
    commonSigns: [
      'USB device not recognized',
      'Slow data transfer speed',
      'Devices disconnecting randomly',
      'Ports not responding properly'
    ],
    whatItHelpsWith: 'USB drivers support device detection, stable connections, reliable data transfer, and proper functioning of connected accessories.'
  };

  return <DriverPageLayout {...data} />;
};

export default USBDriver;