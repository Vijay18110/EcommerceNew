import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useApiRequest from "../../../../../Hooks/apiReq";
import Loader from "../../../../../CommonComponets/Loader";
import { BiHome } from "react-icons/bi";
import { MdEmail, MdLocalPhone, MdOutlineDateRange, MdOutlineEmail } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import SelectBox from "../../../../../Shared/SelectBox";
import InputBox from "../../../../../Shared/InputBox";
import noImg from "../../../../../assets/img/noImg.png";
import { isWithinLast15Days, isWithinLast30Days } from "../../../../../Utils/checkDateWithin";
import Buttonbox from "../../../../../Shared/ButtonBox/Buttonbox";
import TitleSection from "../../../../../Shared/TitleSection/TitleSection";
import SpinnerLoader from "../../../../../CommonComponets/SpinnerLoader";
import { useTransition } from "react";
import PreviewImage from "../../../../../ExternalLib/PreviewImage/PreviewImage.jsx";
import Sidebar from "../../../../../CommonComponets/SideBar.jsx";
import BusinessAddCustomer from "../AddCustomer/AddCustomer.jsx";
const filterOptions = [
  { Id: "All", Name: "All" },
  { Id: 1, Name: "Last 15 Days" },
  { Id: 2, Name: "Last 30 Days" },
  { Id: "P", Name: "KYC Pending" },
];
const BussinessCustomerList = () => {
  const [recentCustomers, setRecentCustomers] = useState([]);
  const [ProfileError, setProfileError] = useState(false);

  const { error, loading, recallRequest, response, sendApiRequest, status } =
    useApiRequest();
  const { error: Serror, loading: Sloading, recallRequest: SrecallRequest, response: Sresponse, sendApiRequest: SsendApiRequest, status: Sstatus } =
    useApiRequest();
  const navigate = useNavigate();
  const [isFiltering, startTransition] = useTransition()

  const [customerData, setCustomerData] = useState([]);
  const [SelfcustomerData, setSelfCustomerData] = useState([]);
  const [firstCallDataSelf, setFirstCallDataSelf] = useState([]);
  const [firstCallDataRef, setFirstCallDataRef] = useState([]);
  // referal customer list
  const getCustomerList = () => {
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    const data = {
      AssoID: loggedInUser?.AutoID,
      LoginToken: loggedInUser?.LoginToken,
      AppVersion: loggedInUser?.AppVersion,
      DeviceType: "Web",
      Mode: "SELECT",

      CustomerType: "N",
    };
    sendApiRequest(
      "POST",
      "/GetCustomerList",
      { ...data },
      {
        onSuccess: (res) => {
          const customerListIsPurchaseProperty = res?.Response?.CustomerListData.filter((item) => item?.IsPurchaseProperty === "1");
          const customerListIsNotPurchaseProperty = res?.Response?.CustomerListData.filter((item) => item?.IsPurchaseProperty !== "1");
          const RecentCustomers = res?.Response?.CustomerListData?.filter((item) => isWithinLast30Days(item.CreatedOn))
          setRecentCustomers(RecentCustomers);
          setCustomerData([...customerListIsPurchaseProperty, ...customerListIsNotPurchaseProperty]);
          setFirstCallDataRef([...customerListIsPurchaseProperty, ...customerListIsNotPurchaseProperty]);
        },
        onStatus3: () => {
          navigate("/login");
        },
      }
    );
  };
  //self customer list
  const getSelfCustomerList = () => {
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    const data = {
      AssoID: loggedInUser?.AutoID,
      LoginToken: loggedInUser?.LoginToken,
      AppVersion: loggedInUser?.AppVersion,
      DeviceType: "Web",
      Mode: "SELECT",
      Status: "",
      Filter: "",
      SearchKey: "",
      CustomerType: "Y",
    };
    SsendApiRequest(
      "POST",
      "/GetCustomerList",
      { ...data },
      {
        onSuccess: (res) => {
          const customerListIsPurchaseProperty = res?.Response?.CustomerListData.filter((item) => item?.IsPurchaseProperty === "1");
          const customerListIsNotPurchaseProperty = res?.Response?.CustomerListData.filter((item) => item?.IsPurchaseProperty !== "1");
          setSelfCustomerData([...customerListIsPurchaseProperty, ...customerListIsNotPurchaseProperty]);
          setFirstCallDataSelf([...customerListIsPurchaseProperty, ...customerListIsNotPurchaseProperty])
        },
        onStatus3: () => {
          navigate("/login");
        },
      }
    );
  };
  useEffect(() => {
    getCustomerList();
    getSelfCustomerList()
  }, []);
  // searching customer
  const [search, setSearch] = useState(null);
  const handleSearching = (value, name) => {
    startTransition(() => {
      setSearch(value)
      if (!value.trim()) {
        setCustomerData(firstCallDataRef);
        setSelfCustomerData(firstCallDataSelf)
        return;
      }
      const filterdata = response?.CustomerListData.filter((item) => {
        return (
          item?.CustomerName.toLowerCase()?.includes(value.toLowerCase()) ||
          item?.CustomerCode?.toLowerCase()?.includes(value.toLowerCase())
        );
      });
      // console.log(filterdata)
      setCustomerData(filterdata);
      const filterdataSelf = Sresponse?.CustomerListData.filter((item) => {
        return (
          item?.CustomerName.toLowerCase()?.includes(value.toLowerCase()) ||
          item?.CustomerCode?.toLowerCase()?.includes(value.toLowerCase())
        );
      });
      setSelfCustomerData(filterdataSelf)
    })
  };
  //debouncing search
  const debounceRef = useRef();
  const [sortState, setSortState] = useState("original"); // 'asc', 'desc', 'original'

  const [selected, setSelected] = useState("")
  const handleStatusChange = (sortBy) => {
    startTransition(() => {
      setSearch("")
      setSelected(sortBy)
      if (sortBy === "All") {
        setCustomerData(firstCallDataRef);
        setSelfCustomerData(firstCallDataSelf)
        return
      }
      if (sortBy === "P") {

        const filteredData = response?.CustomerListData?.filter((item) => item.KYCStatus === sortBy);
        const filteredDataSelf = Sresponse?.CustomerListData?.filter((item) => item.KYCStatus === sortBy);
        setCustomerData(filteredData);
        setSelfCustomerData(filteredDataSelf);
        return
      }
      if (sortBy == 1) {
        const filteredData = response?.CustomerListData?.filter((item) => isWithinLast15Days(item.CreatedOn));
        const filteredDataSelf = Sresponse?.CustomerListData?.filter((item) => isWithinLast15Days(item.CreatedOn));
        // console.log(filteredData)
        setCustomerData(filteredData);
        setSelfCustomerData(filteredDataSelf);
        return
      }
      if (sortBy == 2) {
        const filteredData = response?.CustomerListData?.filter((item) => isWithinLast30Days(item.CreatedOn));
        const filteredDataSelf = Sresponse?.CustomerListData?.filter((item) => isWithinLast30Days(item.CreatedOn));
        setCustomerData(filteredData);
        setSelfCustomerData(filteredDataSelf);
        return
      }
    })
  }
  const handleError = () => {
    setProfileError(true)
  }
  const [isCustomerAdd, setIsCustomer] = useState(false);

  console.log(SelfcustomerData, "SelfcustomerData")
  console.log(customerData, "referalcustomerData")
  return (
    <>
      <div class="content">
        {isCustomerAdd && (
          <Sidebar
            setIsFilter={() => setIsCustomer((prev) => !prev)}
            heading="Add Your Next Customer & Build A Strong Foundation For Success!"
          >
            <BusinessAddCustomer getSelfCustomerList={getSelfCustomerList} getCustomerList={getCustomerList} setIsCustomer={setIsCustomer} />
          </Sidebar>
        )}
        <div class="mb-9">
          <div class="row g-2 mb-4">
            <div class="col-auto">
              <TitleSection text="Customers" />
            </div>
          </div>
          <ul class="nav nav-links mb-3 mb-lg-2 mx-n3">
            <li class="nav-item ">
              <a class="nav-link active" aria-current="page">
                <span className="textColor">All </span>
                <span class="text-body-tertiary fw-semibold textColor">
                  ({customerData?.length + SelfcustomerData?.length})
                </span>
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link">
                <span class="textColor">Recent Customers </span>
                <span class="text-body-tertiary fw-semibold textColor">({recentCustomers?.length})</span>
              </a>
            </li>
          </ul>
          <div
            id="products"
            data-list='{"valueNames":["customer","email","total-orders","total-spent","city","last-seen","last-order"],"page":10,"pagination":true}'
          >
            <div class="row mb-2">
              <div className="col-md-5 mb-1">
                <InputBox
                  id="subject"
                  type="search"
                  onChange={(e) => handleSearching(e.target.value, "")}
                  value={search}
                  placeholder="Search customers by name or code"
                  label="Search customers by name or code"
                />
              </div>
              <div className="col-md-4  mb-1">
                <SelectBox
                  label="Filter"
                  value={selected}
                  options={filterOptions}
                  onChange={(e) => handleStatusChange(e.target.value)}
                />
              </div>
              <div class="col-md-3 col-6  text-md-end   mb-1">
                <Buttonbox text="Add Customer" handleClick={() => setIsCustomer(true)} />
              </div>
            </div>
            <div className="row">
              <div className="col-12">
                <div className="  p-2">
                  {isFiltering && <SpinnerLoader />}
                  {/* SELF CUSTOMERS */}
                  <h5 className="fw-bold bg-success-subtle p-2 headingColor text-center mb-4">
                    Self Customer Details
                  </h5>
                  <div className="row g-4">
                    {SelfcustomerData?.length > 0 ? (
                      SelfcustomerData.map((item, index) => (
                        <div className="col-12 col-md-6   col-lg-4" key={index}>
                          <div className={` ${item?.CustomerStatus === "Y"
                            ? " border-end border-3 border-start border-success-subtle"
                            : " border-end border-3 border-start border-danger-subtle  "
                            } h-100 p-3  card shadow-md rounded-3`}>
                            <div className="d-flex align-items-start">
                              <PreviewImage
                                className="rounded-circle   me-3"
                                imgwithUrl={
                                  item?.ProfileFilePath + item?.CustomerProfile
                                }
                                style={{ width: 50, height: 50 }}
                              />
                              <div>
                                <h6 className="mb-1 headingColor   ">
                                  {item?.Solutation} {item?.CustomerName}
                                </h6>
                                <Link
                                  to={`/customers/customer-details`}
                                  state={{ customerId: item?.CustomerID }}
                                  className="text-decoration-underline "
                                >
                                  {item?.CustomerCode}{" "}
                                  {item?.IsPurchaseProperty === "1" && (
                                    <BiHome
                                      className="text-danger ms-1"
                                      size={14}
                                    />
                                  )}
                                </Link>
                              </div>
                            </div>
                            <hr className="my-3" />
                            <div className="small d-flex justify-content-between ">
                              <div>
                                <div className="mb-2 ">
                                  <MdLocalPhone className="label me-1" />
                                  {item?.PrimaryMobile ? (
                                    <a
                                      href={`tel:${item?.PrimaryMobile}`}
                                      className="  text-decoration-none value"
                                    >
                                      {item?.PrimaryMobile}
                                    </a>
                                  ) : (
                                    "----"
                                  )}
                                </div>
                                <div className="mb-2 ">
                                  <FaWhatsapp className="label me-1" />
                                  {item?.WhatsappNo ? (
                                    <a
                                      href={`https://api.whatsapp.com/send/?phone=${item?.WhatsappNo}`}
                                      className="text-color text-decoration-none"
                                    >
                                      {item?.WhatsappNo}
                                    </a>
                                  ) : (
                                    "----"
                                  )}
                                </div>
                              </div>
                              <div>
                                <div className="mb-2 value">
                                  <MdOutlineEmail className="label" />{" "}
                                  {item?.EmailID ? (
                                    <a
                                      href={`mailto:${item?.EmailID}`}
                                      className="text-color text-decoration-none"
                                    >
                                      {item?.EmailID}
                                    </a>
                                  ) : (
                                    "----"
                                  )}
                                </div>
                                <div className="mb-2  label ">
                                  Created On:  <MdOutlineDateRange className="label" /><span className="value">  {item?.CreatedOn || "----"}</span>
                                </div>
                              </div>
                            </div>
                            <div className="mt-2 d-flex justify-content-between">
                              <div className="label">
                                KYC Status:
                                <span className="value ms-1">
                                  {item?.AadharKYCStatus === "Y" &&
                                    item?.BankKYCStatus === "Y" &&
                                    item?.PanKYCStatus === "Y" ? (
                                    <span className="badge bg-success">Active</span>
                                  ) : item?.AadharKYCStatus === "N" &&
                                    item?.BankKYCStatus === "N" &&
                                    item?.PanKYCStatus === "N" ? (
                                    <span className="badge bg-light text-dark">Not Uploaded</span>
                                  ) : (
                                    <span className="badge bg-warning text-dark">Pending</span>
                                  )}
                                </span>
                              </div>
                              <div className="label">
                                Login:
                                <span className="value ms-1">
                                  {item?.CustomerStatus === "Y" ? (
                                    <span className="badge bg-success">Active</span>
                                  ) : (
                                    <span className="badge bg-danger">Inactive</span>
                                  )}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="col-12 text-center text-danger">
                        No Self Customers Found
                      </div>
                    )}
                  </div>

                  {/* REFERRAL CUSTOMERS */}
                  <h5 className="fw-bold p-2 bg-secondary-subtle text-center headingColor mt-5 mb-4">
                    Referral Customer Details
                  </h5>
                  <div className="row  g-4">
                    {customerData?.length > 0 ? (
                      customerData
                        .filter((item) => item.CustomerType !== "Y")
                        .map((item, index) => (
                          <div className="col-12  col-md-6 col-lg-4" key={index}>
                            {/* <div
                              className={` ${item?.CustomerStatus === "Y"
                                ? "border-0 border-end border-2 border-start border-success-subtle"
                                : "border-0 border-end border-2 border-start border-danger-subtle"
                                } h-100 p-3 card shadow-sm rounded-3`}
                            >
                              <div className="d-flex align-items-start">
                                <PreviewImage
                                  className="rounded-circle me-3"
                                  imgwithUrl={
                                    item?.ProfileFilePath +
                                    item?.CustomerProfile
                                  }
                                  style={{ width: 50, height: 50 }}
                                />
                                <div>
                                  <h6 className="mb-1 fw-semibold headingColor">
                                    {item?.Solutation} {item?.CustomerName}
                                  </h6>
                                  <Link
                                    to={`/customers/customer-details`}
                                    state={{ customerId: item?.CustomerID }}
                                    className=" text-decoration-underline small"
                                  >
                                    {item?.CustomerCode}{" "}
                                    {item?.IsPurchaseProperty === "1" && (
                                      <BiHome
                                        className="text-danger ms-1"
                                        size={14}
                                      />
                                    )}
                                  </Link>
                                </div>
                              </div>

                              <hr className="my-3 " />

                              <div className="small d-flex justify-content-between  text-muted">
                                <div>
                                  <div className="mb-2 text-color">
                                    <MdLocalPhone className="text-primary me-1" />
                                    {item?.PrimaryMobile ? (
                                      <a
                                        href={`tel:${item?.PrimaryMobile}`}
                                        className="text-color text-decoration-none"
                                      >
                                        {item?.PrimaryMobile}
                                      </a>
                                    ) : (
                                      "----"
                                    )}
                                  </div>
                                  <div className="mb-2 text-color">
                                    <FaWhatsapp className="text-success me-1" />
                                    {item?.WhatsappNo ? (
                                      <a
                                        href={`https://api.whatsapp.com/send/?phone=${item?.WhatsappNo}`}
                                        className="text-color text-decoration-none"
                                      >
                                        {item?.WhatsappNo}
                                      </a>
                                    ) : (
                                      "----"
                                    )}
                                  </div>
                                </div>
                                <div>
                                  <div className="mb-2 text-color">
                                    <MdOutlineEmail />{" "}
                                    {item?.EmailID ? (
                                      <a
                                        href={`mailto:${item?.EmailID}`}
                                        className="text-color text-decoration-none"
                                      >
                                        {item?.EmailID}
                                      </a>
                                    ) : (
                                      "----"
                                    )}
                                  </div>
                                  <div className="mb-2 text-color">
                                    <MdOutlineDateRange /> Created On: {item?.CreatedOn || "----"}
                                  </div>
                                </div>
                              </div>

                              <div className="mt-2 d-flex justify-content-between">
                                <span>
                                  {item?.AadharKYCStatus === "Y" &&
                                    item?.BankKYCStatus === "Y" &&
                                    item?.PanKYCStatus === "Y" ? (
                                    <span className="badge bg-success">
                                      KYC: Active
                                    </span>
                                  ) : item?.AadharKYCStatus === "N" &&
                                    item?.BankKYCStatus === "N" &&
                                    item?.PanKYCStatus === "N" ? (
                                    <span className="badge bg-danger ">
                                      KYC: Not Uploaded
                                    </span>
                                  ) : (
                                    <span className="badge bg-warning text-dark">
                                      KYC: Pending
                                    </span>
                                  )}
                                </span>
                                <span>
                                  {item?.CustomerStatus === "Y" ? (
                                    <span className="badge bg-success">
                                      Login: Active
                                    </span>
                                  ) : (
                                    <span className="badge bg-danger">
                                      Login: Inactive
                                    </span>
                                  )}
                                </span>
                              </div>
                            </div> */}
                            <div
                              className={`${item?.CustomerStatus === "Y"
                                ? "border-0 border-end border-2 border-start border-success-subtle"
                                : "border-0 border-end border-2 border-start border-danger-subtle"
                                } h-100 p-3 card shadow-sm rounded-3`}
                            >
                              {/* Header */}
                              <div className="d-flex align-items-start">
                                <PreviewImage
                                  className="rounded-circle me-3"
                                  imgwithUrl={item?.ProfileFilePath + item?.CustomerProfile}
                                  style={{ width: 50, height: 50 }}
                                />
                                <div>
                                  <div className="value mb-1">{item?.Solutation} {item?.CustomerName}</div>
                                  <Link
                                    to={`/customers/customer-details`}
                                    state={{ customerId: item?.CustomerID }}
                                    className="value text-decoration-underline small"
                                  >
                                    {item?.CustomerCode}{" "}
                                    {item?.IsPurchaseProperty === "1" && (
                                      <BiHome className="text-danger ms-1" size={14} />
                                    )}
                                  </Link>
                                </div>
                              </div>

                              <hr className="my-3" />

                              {/* Contact Info */}
                              <div className="small d-flex justify-content-between text-muted">
                                <div>
                                  <div className="mb-2">
                                    <span className="label d-flex align-items-center">
                                      <MdLocalPhone className="me-1 label" />
                                      {item?.PrimaryMobile ? (
                                        <a href={`tel:${item?.PrimaryMobile}`} className="text-decoration-none value">
                                          {item?.PrimaryMobile}
                                        </a>
                                      ) : (
                                        "----"
                                      )}
                                    </span>

                                  </div>
                                  <div className="mb-2">
                                    <span className="label d-flex align-items-center">
                                      <FaWhatsapp className="me-1 level" />
                                      {item?.WhatsappNo ? (
                                        <a
                                          href={`https://api.whatsapp.com/send/?phone=${item?.WhatsappNo}`}
                                          className="text-decoration-none value"
                                        >
                                          {item?.WhatsappNo}
                                        </a>
                                      ) : (
                                        "----"
                                      )}
                                    </span>

                                  </div>
                                </div>

                                <div>
                                  <div className="mb-2">
                                    <span className="label d-flex align-items-center">
                                      <MdOutlineEmail className="me-1 label " />
                                      {item?.EmailID ? (
                                        <a href={`mailto:${item?.EmailID}`} className="text-decoration-none value">
                                          {item?.EmailID}
                                        </a>
                                      ) : (
                                        "----"
                                      )}
                                    </span>

                                  </div>
                                  <div className="mb-2">
                                    <span className="label d-flex align-items-center">
                                      <MdOutlineDateRange className="me-1  label" /> Created On:
                                      <span className="value">{item?.CreatedOn || "----"}</span>
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Footer */}
                              <div className="mt-2 d-flex justify-content-between">
                                <div className="label">
                                  KYC Status:
                                  <span className="value ms-1">
                                    {item?.AadharKYCStatus === "Y" &&
                                      item?.BankKYCStatus === "Y" &&
                                      item?.PanKYCStatus === "Y" ? (
                                      <span className="badge bg-success">Active</span>
                                    ) : item?.AadharKYCStatus === "N" &&
                                      item?.BankKYCStatus === "N" &&
                                      item?.PanKYCStatus === "N" ? (
                                      <span className="badge bg-light text-dark">Not Uploaded</span>
                                    ) : (
                                      <span className="badge bg-warning text-dark">Pending</span>
                                    )}
                                  </span>
                                </div>
                                <div className="label">
                                  Login:
                                  <span className="value ms-1">
                                    {item?.CustomerStatus === "Y" ? (
                                      <span className="badge bg-success">Active</span>
                                    ) : (
                                      <span className="badge bg-danger">Inactive</span>
                                    )}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))
                    ) : (
                      <div className="col-12 text-center text-danger">
                        No Referral Customers Found
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {loading && <Loader />}
      </div >
    </>
  );
};

export default BussinessCustomerList;
