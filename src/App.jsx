// src/App.jsx
import { useEffect, useState, useCallback } from 'react';
import PhoneFrame from './components/PhoneFrame';
import Onboarding from './screens/Onboarding';
import Home from './screens/Home';
import Goals from './screens/Goals';
import People from './screens/People';
import History from './screens/History';
import Settings from './screens/Settings';
import { useUserStore } from './store/useUserStore';
import { beneficiaries as beneficiariesApi } from './lib/api';

export default function App() {
  const { user } = useUserStore();
  const [activeTab, setActiveTab] = useState('home');
  const [beneficiaryList, setBeneficiaryList] = useState([]);

  const loadBeneficiaries = useCallback(async () => {
    if (!user?.id) return;
    try {
      const { beneficiaries } = await beneficiariesApi.list(user.id);
      setBeneficiaryList(beneficiaries);
    } catch {
      // non-fatal — leave list as-is
    }
  }, [user?.id]);

  useEffect(() => {
    loadBeneficiaries();
  }, [loadBeneficiaries]);

  // if (!user) {
  //   return (
  //     <PhoneFrame activeTab={activeTab} onTabChange={setActiveTab} showNav={false}>
  //       <Onboarding />
  //     </PhoneFrame>
  //   );
  // }

  return (
    <PhoneFrame activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'home' && <Home />}
      {activeTab === 'goals' && <Goals goals={[]} />}
      {activeTab === 'people' && <People list={beneficiaryList} onAdded={loadBeneficiaries} />}
      {activeTab === 'history' && <History transactions={[]} />}
      {activeTab === 'settings' && <Settings />}
    </PhoneFrame>
  );
}
