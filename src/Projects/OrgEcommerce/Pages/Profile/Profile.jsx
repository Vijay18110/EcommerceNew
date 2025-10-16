
import React, { useEffect } from 'react'
import PersonalInfoForm from './tabs/PersonalInfoForm'
import AddressForm from './tabs/AddressForm'
import KYCSection from './tabs/KYCSection'
import ProfileHeader from './ProfileHeader'
import PersonalTabs from './PersonalTabs'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProfileDetails } from '../../../../Redux/Slices/OrgProfileSlice'
const Profile = () => {
    const { profileDetails: profileDetails, loading, error, } = useSelector((state) => state.OrgProfile);
    const dispatch = useDispatch()
    const [activeTab, setActiveTab] = React.useState("PersonalInformation")
    const onTabChange = (tab) => {
        setActiveTab(tab)
    }
    useEffect(() => {
        dispatch(fetchProfileDetails())
    }, [])
    return (
        <div class="content">
            <div class="row">
                <div class="col-12 col-xl-12 mb-3">
                    <ProfileHeader />
                </div>
                <div class="col-12 col-xl-12 mb-3">
                    <div class="card h-100 w-100 overflow-hidden">
                        <div class="card-body p-3">
                            <PersonalTabs activeTab={activeTab} onTabChange={onTabChange} />
                            <div class="tab-content mt-3" id="myTabContent">
                                {activeTab === "PersonalInformation" && <PersonalInfoForm profileDetails={profileDetails} />}
                                {activeTab === "PersonalAddress" && <AddressForm profileDetails={profileDetails} />}
                                {activeTab === "MyKYC" && <KYCSection />}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Profile



