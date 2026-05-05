import React from 'react';
import { Volume2, Headphones, Mic, Radio } from 'lucide-react';
import DriverPageLayout from '../../components/drivers/DriverPageLayout';

const AudioDriver = () => {
  const data = {
    title: 'Audio Drivers',
    description: 'Audio drivers help your computer understand and manage sound-related devices like speakers, headphones, and microphones. They support clear sound output, proper input detection, and smoother everyday audio use.',
    icon: Volume2,
    benefits: [
      { title: 'Clear Sound Output', desc: 'Helps speakers and headphones produce sound properly.', icon: Headphones },
      { title: 'Microphone Access', desc: 'Helps your system recognize microphones for recording or calls.', icon: Mic },
      { title: 'Better Audio Control', desc: 'Supports volume, input, output, and sound setting behavior.', icon: Radio },
    ],
    whyItMatters: {
      text: 'A suitable audio driver helps your system understand how to send and receive sound through the correct device.'
    },
    commonSigns: [
      'No sound from speakers or headphones',
      'Microphone not showing in settings',
      'Crackling, delay, or low-quality sound',
      'Audio device not detected after an update'
    ],
    whatItHelpsWith: 'Audio drivers support sound output, microphone input, volume controls, device switching, and basic sound stability across everyday system use.'
  };

  return <DriverPageLayout {...data} />;
};

export default AudioDriver;