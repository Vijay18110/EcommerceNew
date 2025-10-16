import React from 'react';
import PersonalInfoForm from './tabs/PersonalInfoForm';
import AddressForm from './tabs/AddressForm';
import KYCSection from './tabs/KYCSection';

const PersonalTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'PersonalInformation', label: 'Personal Information' },
    { id: 'PersonalAddress', label: 'Personal Address' },
    { id: 'MyKYC', label: 'My KYC' },
  ];

  return (
    <>
      <ul className="nav nav-underline fs-9" role="tablist">
        {tabs.map(tab => (
          <li className="nav-item" key={tab.id}>
            <button
              className={`nav-link ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onTabChange(tab.id)}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>

      {/* <div className="tab-content mt-3">
        {activeTab === 'PersonalInformation' && <PersonalInfoForm />}
        {activeTab === 'PersonalAddress' && <AddressForm />}
        {activeTab === 'MyKYC' && <KYCSection />}
      </div> */}
    </>
  );
};

export default PersonalTabs;
