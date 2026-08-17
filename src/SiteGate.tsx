import { useState } from 'react';
import App from './App';
import { ShelvedNotice } from './components/UI/ShelvedNotice';

export default function SiteGate() {
  const [acknowledged, setAcknowledged] = useState(false);

  if (!acknowledged) {
    return <ShelvedNotice onAccept={() => setAcknowledged(true)} />;
  }

  return <App />;
}
