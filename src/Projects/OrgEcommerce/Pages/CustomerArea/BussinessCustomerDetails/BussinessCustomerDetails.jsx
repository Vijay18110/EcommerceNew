import React, { useEffect } from "react";
import PreviewImage from "../../../../../ExternalLib/PreviewImage/PreviewImage.jsx.jsx";
import noimage from "../../../../../assets/img/noimage.avif";
import BreadCrumb from "../../../../../Shared/BreadCrumb/BreadCrumb.jsx";
import ProfileHeader from "./Profile/ProfileHeader.jsx";
import PersonalInfoForm from "./Profile/tabs/PersonalInfoForm.jsx";
import AddressForm from "./Profile/tabs/AddressForm.jsx";
import PersonalTabs from "../../Profile/PersonalTabs.jsx";
import { fetchCustomerDetails } from "../../../../../Redux/Slices/customerSlice.js";
import { useDispatch, useSelector } from "react-redux";
import KYCSection from "./Profile/tabs/KYCSection.jsx";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import Loader from "../../../../../CommonComponets/Loader.jsx";
import BackButton from "../../../../../Shared/BackButton.jsx";
import TitleSection from "../../../../../Shared/TitleSection/TitleSection.jsx";
// import KYCSection from "./Profile/tabs/KYCSection.jsx";
const EcomCustomerDetails = () => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = React.useState("PersonalInformation");
  const onTabChange = (tab) => {
    setActiveTab(tab)
  }
  const dispatch = useDispatch();
  const { customerDetails, loading: CustomerLoading, error: customerError } = useSelector((state) => state.orgCustomerReducer);
  const { state } = useLocation();
  useEffect(() => {
    dispatch(fetchCustomerDetails({
      Fk_CustomerId: state?.customerId,
      AutoId: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AutoID,
    })); // Pass dynamic payload
  }, [dispatch]);
  const navigate = useNavigate();
  return (
    <div class="content">
      <div class="row">
        <div className=" d-flex justify-content-between my-2">
          <TitleSection text={"Customer Details"} />
          <BackButton onClick={() => navigate(-1)} />
        </div>
        <div class="col-12 col-xl-12 mb-3">
          <ProfileHeader />
        </div>
        <div class="col-12 col-xl-12 mb-3">
          <div class="card h-100 w-100 overflow-hidden">
            <div class="card-body p-3">

              <PersonalTabs activeTab={activeTab} onTabChange={onTabChange} />
              <div class="tab-content mt-3" id="myTabContent">

                {activeTab === "PersonalInformation" && <PersonalInfoForm profileDetails={customerDetails} />}

                {activeTab === "PersonalAddress" && <AddressForm profileDetails={customerDetails} />}
                {activeTab === "MyKYC" && <KYCSection CustomerLoading={CustomerLoading} kycDetails={customerDetails} />}
              </div>
            </div>
          </div>
        </div>
      </div>
      {CustomerLoading && <Loader />}
    </div>
  );
};

export default EcomCustomerDetails;
