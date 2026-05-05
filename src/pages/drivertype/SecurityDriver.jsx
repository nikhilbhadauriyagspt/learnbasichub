import React from 'react';
import { ShieldCheck } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const SecurityDriver = () => {
  const data = {
    title: 'Security Drivers',
    description: 'Security drivers help your computer manage hardware-based protection features. They support safe system access, protect data, and ensure secure communication between your device and its components.',
    icon: ShieldCheck,
    benefits: [
      { title: 'Secure Device Access', desc: 'Helps your system manage secure login features like fingerprint or device authentication.', icon: ShieldCheck },
      { title: 'System Protection', desc: 'Supports safe communication between hardware and system processes.', icon: ShieldCheck },
      { title: 'Data Safety', desc: 'Helps protect stored information through system-level security features.', icon: ShieldCheck },
    ],
    whyItMatters: {
      text: 'Security drivers help your system maintain safe operations and protect access to your device and data.'
    },
    commonSigns: [
      'Security features not working properly',
      'Fingerprint or login issues',
      'Security device not detected',
      'Unexpected access or permission problems'
    ],
    whatItHelpsWith: 'Security drivers support safe authentication, system protection, secure data handling, and reliable device access control.'
  };

  return <DriverPageLayout {...data} />;
};

export default SecurityDriver;