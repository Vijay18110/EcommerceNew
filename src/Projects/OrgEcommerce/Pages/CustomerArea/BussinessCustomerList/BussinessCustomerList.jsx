import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useApiRequest from "../../../../../Hooks/apiReq";
import Loader from "../../../../../CommonComponets/Loader";
import { MdEmail, MdLocalPhone } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import SelectBox from "../../../../../Shared/SelectBox";
import InputBox from "../../../../../Shared/InputBox";
import noImg from "../../../../../assets/img/noImg.png";
import { isWithinLast15Days, isWithinLast30Days } from "../../../../../Utils/checkDateWithin";
import Buttonbox from "../../../../../Shared/ButtonBox/Buttonbox";
import TitleSection from "../../../../../Shared/TitleSection/TitleSection";
import { PiShoppingCartFill } from "react-icons/pi";
import { useTransition } from "react";
import SpinnerLoader from "../../../../../CommonComponets/SpinnerLoader";
import PreviewImage from "../../../../../ExternalLib/PreviewImage/PreviewImage.jsx";
const filterOptions = [
  { Id: "All", Name: "All" },
  { Id: 1, Name: "Last 15 Days" },
  { Id: 2, Name: "Last 30 Days" },
  { Id: "P", Name: "KYC Pending" },
];
const EcomCustomerList = () => {
  const [isFiltering, startTransition] = useTransition();
  const [recentCustomers, setRecentCustomers] = useState([]);
  const [ProfileError, setProfileError] = useState(false);
  const [firstCallDataSelf, setFirstCallDataSelf] = useState([]);
  const [firstCallDataRef, setFirstCallDataRef] = useState([]);
  const { error, loading, recallRequest, response, sendApiRequest, status } =
    useApiRequest();
  const { error: Serror, loading: Sloading, recallRequest: SrecallRequest, response: Sresponse, sendApiRequest: SsendApiRequest, status: Sstatus } =
    useApiRequest();
  const navigate = useNavigate();
  const [customerData, setCustomerData] = useState([]);
  const [SelfcustomerData, setSelfCustomerData] = useState([]);
  const getCustomerList = () => {
    if (loading) {
      return
    }
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    const data = {
      AutoId: loggedInUser?.AutoID,
      LoginToken: loggedInUser?.LoginToken,
      AppVersion: loggedInUser?.AppVersion,
      DeviceType: "Web",
      Mode: "SELECT",
      // Status: "",
      // Filter: "",
      // SearchKey: "",
      CustomerType: "N",
    };
    sendApiRequest(
      "POST",
      "/GetCustomerList",
      { ...data },
      {
        onSuccess: (res) => {
          const customerListIsPurchaseProperty = res?.Response?.CustomerListData.filter((item) => item?.IsPurchaseOrder === "1");
          const customerListIsNotPurchaseProperty = res?.Response?.CustomerListData.filter((item) => item?.IsPurchaseOrder !== "1");
          const RecentCustomers = res?.Response?.CustomerListData?.filter((item) => isWithinLast30Days(item.CreatedDate))
          setRecentCustomers((pre) => [...pre, ...RecentCustomers]);
          setCustomerData([...customerListIsPurchaseProperty, ...customerListIsNotPurchaseProperty]);
          setFirstCallDataRef([...customerListIsPurchaseProperty, ...customerListIsNotPurchaseProperty]);
        },
        onStatus3: () => {
          navigate("/login");
        },
      }
    );
  };
  const getSelfCustomerList = () => {
    if (Sloading) {
      return
    }
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
    const data = {
      AutoId: loggedInUser?.AutoID,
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
          const customerListIsPurchaseProperty = res?.Response?.CustomerListData.filter((item) => item?.IsPurchaseOrder === "1");
          const customerListIsNotPurchaseProperty = res?.Response?.CustomerListData.filter((item) => item?.IsPurchaseOrder !== "1");
          const RecentCustomers = res?.Response?.CustomerListData?.filter((item) => isWithinLast30Days(item.CreatedDate))
          setRecentCustomers((pre) => [...pre, ...RecentCustomers]);
          setSelfCustomerData([...customerListIsPurchaseProperty, ...customerListIsNotPurchaseProperty]);
          setFirstCallDataSelf([...customerListIsPurchaseProperty, ...customerListIsNotPurchaseProperty]);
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
    setSearch(value)
    if (!value.trim()) {
      setCustomerData(firstCallDataRef);
      setSelfCustomerData(firstCallDataSelf);
      return;
    }
    startTransition(() => {
      const filterdata = response?.CustomerListData.filter((item) => {
        return (
          item?.CustomerName.toLowerCase()?.includes(value.toLowerCase()) ||
          item?.CustomerCode?.toLowerCase()?.includes(value.toLowerCase())
        );
      });
      setCustomerData(filterdata);
      const filterdataSelf = Sresponse?.CustomerListData.filter((item) => {
        return (
          item?.CustomerName.toLowerCase()?.includes(value.toLowerCase()) ||
          item?.CustomerCode?.toLowerCase()?.includes(value.toLowerCase())
        );
      });
      setSelfCustomerData(filterdataSelf)
    })

    // console.log(filterdata)

  };
  //debouncing search
  const debounceRef = useRef();
  const [sortState, setSortState] = useState("original"); // 'asc', 'desc', 'original'
  const handleToggleSorting = (field) => {
    let newSortState;
    if (sortState === "original") {
      newSortState = "asc";
    } else if (sortState === "asc") {
      newSortState = "desc";
    } else {
      newSortState = "original";
    }
    setSortState(newSortState);
    switch (newSortState) {
      case "asc":
        if (field === "customer") {
          const sorted = [...customerData].sort((a, b) =>
            a.CustName.toLowerCase().localeCompare(b.CustName.toLowerCase())
          );
          setCustomerData(sorted);
        }
        if (field === "email") {
          const sorted = [...customerData].sort((a, b) =>
            a.Email.toLowerCase().localeCompare(b.Email.toLowerCase())
          );
          setCustomerData(sorted);
        }
        if (field === "mobile") {
          const sorted = [...customerData].sort(
            (a, b) => a.PrimaryMobile - b.PrimaryMobile
          );
          setCustomerData(sorted);
        }
        break;

      case "desc":
        if (field === "customer") {
          const sorted = [...customerData].sort((a, b) =>
            b.CustName.toLowerCase().localeCompare(a.CustName.toLowerCase())
          );
          setCustomerData(sorted);
        }
        if (field === "email") {
          const sorted = [...customerData].sort((a, b) =>
            b.Email.toLowerCase().localeCompare(a.Email.toLowerCase())
          );
          setCustomerData(sorted);
        }
        if (field === "mobile") {
          const sorted = [...customerData].sort(
            (a, b) => b.PrimaryMobile - a.PrimaryMobile
          );
          setCustomerData(sorted);
        }
        break;

      case "original":
        setCustomerData(response?.CustomerListData || []);
        break;
      default:
        break;
    }
  };
  const [selected, setSelected] = useState("")
  const handleStatusChange = (sortBy) => {
    setSearch("")
    setSelected(sortBy)
    startTransition(() => {
      if (sortBy === "All") {
        setCustomerData(firstCallDataRef);
        setSelfCustomerData(firstCallDataSelf);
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
        // toast.info("created date from backend is in dd-mm-yyyy format so filter may not work properly", { toastId: "info1" })
        // return
        const filteredData = response?.CustomerListData?.filter((item) => isWithinLast15Days(item.CreatedDate));
        const filteredDataSelf = Sresponse?.CustomerListData?.filter((item) => isWithinLast15Days(item.CreatedDate));
        // console.log(filteredData)
        setCustomerData(filteredData);
        setSelfCustomerData(filteredDataSelf);
        return
      }
      if (sortBy == 2) {
        // toast.info("created date from backend is in dd-mm-yyyy format so filter may not work properly", { toastId: "info1" })
        // return
        const filteredData = response?.CustomerListData?.filter((item) => isWithinLast30Days(item.CreatedDate));
        const filteredDataSelf = Sresponse?.CustomerListData?.filter((item) => isWithinLast30Days(item.CreatedDate));
        setCustomerData(filteredData);
        setSelfCustomerData(filteredDataSelf);
        return
      }
    })
  }
  const handleError = () => {
    setProfileError(true)
  }

  return (
    <>
      <div class="content">

        <div class="mb-9">
          <div class="row g-2 mb-4">
            <div class="col-auto">
              <TitleSection text="Customers" />
            </div>
          </div>
          <ul class="nav nav-links mb-3 mb-lg-2 mx-n3">
            <li class="nav-item">
              <a class="nav-link active" aria-current="page">
                <span>All </span>
                <span class="text-body-tertiary fw-semibold">
                  ({customerData?.length + SelfcustomerData?.length})
                </span>
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link">
                <span>Recent Customers </span>
                <span class="text-body-tertiary fw-semibold">({recentCustomers?.length})</span>
              </a>
            </li>
          </ul>
          <div className="row">
            <div className="col-12">
              <div class="row">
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
                <div className="col-md-4    mb-1">
                  <SelectBox
                    label="Filter"
                    options={filterOptions}
                    value={selected}
                    onChange={(e) => handleStatusChange(e.target.value)}
                  />
                </div>
                <div class="col-md-3 col-6  text-md-end   mb-1">

                  <Buttonbox text="Add Customer" handleClick={() => navigate("/add-customer")} />
                </div>
              </div>
              <div className="row">
                <div className="col-12">
                  <div className="card">
                    {isFiltering && <SpinnerLoader />}
                    <div
                      class="simplebar-content table-responsive"
                      style={{ padding: "0px 4px" }}
                    >
                      <table class="table table-sm fs-9 mb-0">
                        <thead>
                          <tr>
                            <th
                              onClick={() =>
                                handleToggleSorting("customer")
                              }
                              className={
                                sortState === "original"
                                  ? "sort align-middle pe-3"
                                  : sortState === "asc"
                                    ? "sort asc align-middle pe-3"
                                    : "sort desc align-middle pe-3"
                              }
                              scope="col"

                              style={{ width: "15%" }}
                            >
                              CUSTOMER
                            </th>
                            <th
                              onClick={() => handleToggleSorting("mobile")}
                              className={
                                sortState === "original"
                                  ? "sort align-middle pe-3"
                                  : sortState === "asc"
                                    ? "sort asc align-middle pe-3"
                                    : "sort desc align-middle pe-3"
                              }
                              scope="col"

                              style={{ width: "15%" }}
                            >
                              Mobile
                            </th>
                            <th
                              className={
                                sortState === "original"
                                  ? "sort align-middle pe-3"
                                  : sortState === "asc"
                                    ? "sort asc align-middle pe-3"
                                    : "sort desc align-middle pe-3"
                              }
                              onClick={() => handleToggleSorting("email")}
                              scope="col"

                              style={{ width: "20%" }}
                            >
                              Email
                            </th>
                            <th
                              class=" align-middle text-center ps-3"
                              scope="col"

                              style={{ width: "10%" }}
                            >
                              {/* DOB */}
                              Created On
                            </th>
                            <th
                              class=" align-middle text-center ps-7"
                              scope="col"

                              style={{ width: "20%" }}
                            >
                              KYC Status
                            </th>
                            <th
                              class=" align-middle text-center"
                              scope="col"
                              data-sort="last-seen"
                              style={{ width: "15%" }}
                            >
                              Login Status
                            </th>
                          </tr>
                        </thead>
                        <tbody class="list" id="customers-table-body">
                          <tr>
                            <td className=" text-bg-success text-center fs-8" colSpan={6}>Self Customer Details</td>
                          </tr>
                          {SelfcustomerData?.length > 0 ?
                            SelfcustomerData?.map((item, index) => {
                              return (
                                <tr
                                  class="hover-actions-trigger btn-reveal-trigger position-static"
                                  key={index}
                                >
                                  <td class="customer align-middle white-space-nowrap pe-3">
                                    <div
                                      class="d-flex align-items-center text-body-emphasis"
                                    // href="../../../apps/e-commerce/admin/customer-details.html"
                                    >
                                      <div class="avatar avatar-m">
                                        {/* <img
                                          class="rounded-circle"
                                          src={ProfileError ? noImg : item?.ProfileFilePath + item?.CustomerProfile}
                                          alt=""
                                          onError={handleError}
                                        /> */}
                                        <PreviewImage className={"rounded-circle"} imgwithUrl={item?.ProfileFilePath + item?.CustomerProfile} />

                                      </div>
                                      <p class="mb-0 ms-3 text-body-emphasis fw-bold">
                                        <span className="d-flex">
                                          {item?.Solutation} {item?.CustomerName}
                                        </span>
                                        <Link to={`/customers/customer-details`}
                                          state={{ customerId: item?.CustomerID }}
                                          className=" d-flex align-items-center">
                                          <span>  {item?.CustomerCode}</span> {" "}<span className="text-danger mb-1">
                                            {item?.IsPurchaseOrder === "1" && <PiShoppingCartFill className=" text-org" size={15} />}
                                          </span>
                                        </Link>
                                      </p>
                                    </div>
                                  </td>
                                  <td class="email align-middle  white-space-nowrap pe-3">
                                    {item?.PrimaryMobile ? <a
                                      class="fw-semibold text-dark"
                                      href={`tel:${item?.PrimaryMobile}`}
                                    >
                                      <span> <MdLocalPhone color="blue" className=" mb-1" /> {item?.PrimaryMobile}</span>
                                      {/* {item?.WhatsappNo} */}
                                    </a> : "----"}
                                    <p>
                                      {item?.WhatsappNo && <a
                                        class="fw-semibold text-dark"
                                        href={`https://api.whatsapp.com/send/?phone=${item?.WhatsappNo}`}
                                      >
                                        <span><FaWhatsapp className="mb-1" color="green" /> {item?.WhatsappNo}</span>
                                      </a>}</p>
                                  </td>
                                  <td class="email align-middle white-space-nowrap pe-3">
                                    {item?.EmailID ? <a
                                      class="fw-semibold"
                                      href={`mailto:${item?.EmailID}`}
                                    >
                                      <MdEmail className=" text-secondary mb-1 ms-1" />{item?.EmailID}
                                    </a> : "----"}
                                  </td>
                                  <td class="city align-middle white-space-nowrap text-body-highlight ps-7">
                                    {item?.CreatedOn
                                      ? item?.CreatedOn
                                      : "----"}
                                  </td>
                                  <td class="last-seen align-middle white-space-nowrap text-body-tertiary text-center">
                                    {item?.AadharKYCStatus == "Y" &&
                                      item?.BankKYCStatus === "Y" &&
                                      item?.PanKYCStatus === "Y" ? (
                                      <span className="bg-success  text-white px-4 rounded-1 py-1 border-0">
                                        Active
                                      </span>
                                    ) : item?.AadharKYCStatus == "N" &&
                                      item?.BankKYCStatus === "N" &&

                                      item?.PanKYCStatus === "N" ? (
                                      <span className="bg-light  text-secondary px-4 rounded-1 py-1 border-0">
                                        Not Uploaded
                                      </span>
                                    ) : (
                                      <span className="bg-warning  text-white px-4 rounded-1 py-1 border-0">
                                        Pending
                                      </span>
                                    )}
                                  </td>
                                  <td class="last-order align-middle white-space-nowrap text-body-tertiary text-center">
                                    {item?.CustomerStatus === "Y" ? (
                                      <span className="bg-success text-white px-4 rounded-1 py-1 border-0">
                                        Active
                                      </span>
                                    ) : (
                                      <span className="bg-danger text-white    px-4 rounded-1 py-1 border-0">
                                        In Active
                                      </span>
                                    )}
                                  </td>
                                </tr>
                              );
                            }) : <td colSpan={6} className=" text-danger text-center fs-7"> No Self Customers Found:)</td>}
                          <tr>
                            <td className="bg-org text-center fs-8" colSpan={6}>Refer Customer Details</td>
                          </tr>
                          {customerData?.length > 0 ?
                            customerData?.filter((item) => item.CustomerType !== "Y")?.map((item, index) => {
                              return (
                                <tr
                                  class="hover-actions-trigger btn-reveal-trigger position-static"
                                  key={index}
                                >
                                  <td class="customer align-middle white-space-nowrap pe-3">
                                    <div
                                      class="d-flex align-items-center text-body-emphasis"
                                    // href="../../../apps/e-commerce/admin/customer-details.html"
                                    >
                                      <div class="avatar avatar-m">
                                        {/* <img
                                          class="rounded-circle"
                                          src={ProfileError ? noImg : item?.ProfileFilePath + item?.CustomerProfile}
                                          alt=""
                                        /> */}
                                        <PreviewImage className={"rounded-circle"} imgwithUrl={item?.ProfileFilePath + item?.CustomerProfile} />

                                      </div>
                                      <p class="mb-0 ms-3 text-body-emphasis fw-bold">
                                        <span className="d-flex">
                                          {item?.Solutation} {item?.CustomerName}
                                        </span>
                                        <Link
                                          state={{ customerId: item?.CustomerID }}
                                          to={`/customers/customer-details`} className=" d-flex align-items-center">
                                          <span>  {item?.CustomerCode}</span> {" "}<span className="text-danger mb-1">
                                            {item?.IsPurchaseOrder === "1" && <PiShoppingCartFill className="text-org fw-light" size={15} />}
                                          </span>
                                        </Link>
                                      </p>
                                    </div>
                                  </td>
                                  <td class="email align-middle  white-space-nowrap pe-3">
                                    {item?.PrimaryMobile ? <a
                                      class="fw-semibold text-dark"
                                      href={`tel:${item?.PrimaryMobile}`}
                                    >
                                      <span> <MdLocalPhone color="blue" className=" mb-1" /> {item?.PrimaryMobile}</span>
                                      {/* {item?.WhatsappNo} */}
                                    </a> : "----"}
                                    <p>
                                      {item?.WhatsappNo && <a
                                        class="fw-semibold text-dark"
                                        href={`https://api.whatsapp.com/send/?phone=${item?.WhatsappNo}`}
                                      >
                                        <span><FaWhatsapp className="mb-1" color="green" /> {item?.WhatsappNo}</span>
                                      </a>}</p>
                                  </td>
                                  <td class="email align-middle white-space-nowrap pe-3">
                                    {item?.EmailID ? <a
                                      class="fw-semibold"
                                      href={`mailto:${item?.EmailID}`}
                                    >
                                      <MdEmail className=" text-secondary mb-1 ms-1" />{item?.EmailID}
                                    </a> : "---"}
                                  </td>
                                  <td class="city align-middle white-space-nowrap text-body-highlight ps-7">
                                    {item?.CreatedOn ? item?.CreatedOn : "---"}
                                  </td>
                                  <td class="last-seen align-middle white-space-nowrap text-body-tertiary text-center">
                                    {item?.AadharKYCStatus == "Y" &&
                                      item?.BankKYCStatus === "Y" &&
                                      item?.PanKYCStatus === "Y" ? (
                                      <span className="bg-success  text-white px-4 rounded-1 py-1 border-0">
                                        Active
                                      </span>
                                    ) : item?.AadharKYCStatus == "N" &&
                                      item?.BankKYCStatus === "N" &&
                                      item?.PanKYCStatus === "N" ? (
                                      <span className="bg-light text-secondary   px-4 rounded-1 py-1 border-0">
                                        Not Uploaded
                                      </span>
                                    ) : (
                                      <span className="bg-warning  text-white px-4 rounded-1 py-1 border-0">
                                        Pending
                                      </span>
                                    )}
                                  </td>
                                  <td class="last-order align-middle white-space-nowrap text-body-tertiary text-center">
                                    {item?.CustomerStatus === "Y" ? (
                                      <span className="bg-success text-white px-4 rounded-1 py-1 border-0">
                                        Active
                                      </span>
                                    ) : (
                                      <span className="bg-danger  text-white px-4 rounded-1 py-1 border-0">
                                        In Active
                                      </span>
                                    )}
                                  </td>
                                </tr>
                              );
                            }) : <td colSpan={6} className=" text-danger text-center fs-7"> No Referal Customers Found:)</td>}
                        </tbody>
                      </table>
                    </div>






                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {loading && <Loader />}

    </>
  );
};

export default EcomCustomerList;
