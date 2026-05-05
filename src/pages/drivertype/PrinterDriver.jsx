import React from 'react';
import { Printer } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const PrinterDriver = () => {
  const data = {
    title: 'Printer Drivers',
    description: 'Printer drivers help your computer send documents to a printer in a format it can understand. They support proper layout, clear output, and smooth communication between your system and the printer.',
    icon: Printer,
    benefits: [
      { title: 'Accurate Printing', desc: 'Helps documents print with correct layout, text, and formatting.', icon: Printer },
      { title: 'Smooth Print Jobs', desc: 'Supports proper handling of multiple or large print tasks.', icon: Printer },
      { title: 'Device Features', desc: 'Enables options like paper size, quality settings, and basic controls.', icon: Printer },
    ],
    whyItMatters: {
      text: 'Printer drivers help your system communicate clearly with your printer, ensuring documents are printed correctly and consistently.'
    },
    commonSigns: [
      'Printer not responding or showing offline',
      'Incorrect or broken print layout',
      'Print jobs getting stuck',
      'Missing print options in settings'
    ],
    whatItHelpsWith: 'Printer drivers support document formatting, print queue handling, device communication, and consistent printing performance.'
  };

  return <DriverPageLayout {...data} />;
};

export default PrinterDriver;