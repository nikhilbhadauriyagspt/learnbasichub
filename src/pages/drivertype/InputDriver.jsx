import React from 'react';
import { Keyboard } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const InputDriver = () => {
  const data = {
    title: 'Input Drivers',
    description: 'Input drivers help your computer understand actions from devices like keyboards, mice, and touchpads. They support accurate typing, smooth cursor movement, and reliable interaction with your system.',
    icon: Keyboard,
    benefits: [
      { title: 'Smooth Input Response', desc: 'Helps your keyboard and mouse respond correctly to every action.', icon: Keyboard },
      { title: 'Touchpad Behavior', desc: 'Supports scrolling, gestures, and basic touchpad movements.', icon: Keyboard },
      { title: 'Device Interaction', desc: 'Ensures your system understands input from connected devices.', icon: Keyboard },
    ],
    whyItMatters: {
      text: 'Input drivers help your system understand user actions and convert them into commands, making everyday interaction smooth and accurate.'
    },
    commonSigns: [
      'Keyboard keys not responding properly',
      'Mouse movement lag or delay',
      'Touchpad gestures not working',
      'Unexpected input behavior'
    ],
    whatItHelpsWith: 'Input drivers support typing accuracy, cursor movement, gesture control, and smooth communication between your system and input devices.'
  };

  return <DriverPageLayout {...data} />;
};

export default InputDriver;