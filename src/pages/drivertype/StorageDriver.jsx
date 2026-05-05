import React from 'react';
import { HardDrive } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const StorageDriver = () => {
  const data = {
    title: 'Storage Drivers',
    description: 'Storage drivers help your computer manage communication with storage devices like hard drives and solid-state drives. They support data transfer, file access, and overall system responsiveness.',
    icon: HardDrive,
    benefits: [
      { title: 'Faster Data Access', desc: 'Helps your system read and write data more efficiently.', icon: HardDrive },
      { title: 'Drive Recognition', desc: 'Ensures your storage devices are properly detected by the system.', icon: HardDrive },
      { title: 'Stable File Handling', desc: 'Supports smooth saving, opening, and transfer of files.', icon: HardDrive },
    ],
    whyItMatters: {
      text: 'Storage drivers help your system manage files efficiently and ensure your data is accessed and saved without issues.'
    },
    commonSigns: [
      'Slow system startup or loading time',
      'Drive not showing in system',
      'Files taking longer to open or save',
      'Unexpected storage-related issues'
    ],
    whatItHelpsWith: 'Storage drivers support faster data access, smooth file handling, reliable device detection, and stable system performance.'
  };

  return <DriverPageLayout {...data} />;
};

export default StorageDriver;