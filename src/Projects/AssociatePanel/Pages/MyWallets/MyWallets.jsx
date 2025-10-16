import React, { use, useEffect, useMemo, useRef, useState } from "react";
import Loader from "../../../../CommonComponets/Loader";
import MainWallet from "./MainWallet";
import ProDiscount from "./ProDiscount";
import DiscountWallet from "./DiscountWallet";
import ExpenseWallet from "./ExpenseWallet";
import AddvancedWallet from "./AddvancedWallet";
import { useNavigate } from "react-router-dom";
import useApiRequest from "../../../../Hooks/apiReq";

import convertInMonthsFormat from "../../../../Utils/convertDateInMonthsFormate.js";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import { convertToINRFormat } from "../../../../Utils/INRConvert";
import DateFilterBar from "../../../../CommonComponets/DateFilterBar/DateFilterBar";
import moment from "moment";
import { useDateRange } from "../../../../Hooks/useDatePicker";
import Salary_Wallet from "./SalaryWallet";
import useWindowWidth from "../../../../Hooks/useWindow";
import "./wallet.css";
import { icons } from "antd/es/image/PreviewGroup";
import PreviewImage from "../../../../ExternalLib/PreviewImage/PreviewImage.jsx";
import { useDispatch, useSelector } from "react-redux";
import RightSidebar from "../../../../CommonComponets/SideBar.jsx";
import Sidebar from "../../../../CommonComponets/SideBar.jsx";
import { uiAction } from "../../../../Redux/Slices/uiSlice.js";

const MyWallets = () => {

  const actIndex = useSelector((state) => state.uiReducers.actIndex);
  const prevActIndex = useRef();

  useEffect(() => {
    prevActIndex.current = actIndex;
  }, []);

  // You can access old and new values:
  console.log("Old:", prevActIndex.current, "New:", actIndex);

  const [tab, setTab] = useState("tab-main-wallet");
  const navigate = useNavigate();
  const [lastFilter, setPreviousFilter] = useState("");
  const [startingBanlance, setStartingBalance] = useState(0);
  const [closingBanlance, setClosingBanlance] = useState(0);
  //date logic
  const from = dayjs(new Date());
  const to = dayjs(new Date());
  const today = new Date();

  const [FromDate, setFromDate] = useState(
    dayjs(new Date(today.getFullYear(), today.getMonth(), 1))
  );
  const [ToDate, setToDate] = useState(dayjs(new Date()));

  //main ledger
  const { error, loading, recallRequest, response, sendApiRequest, status } =
    useApiRequest();
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  const getMainLedger = (From, To, tab) => {
    const formattedFromDate = From ? moment(From).format("DD-MM-YYYY") : "";
    const formattedToDate = To ? moment(To).format("DD-MM-YYYY") : "";
    const data = {
      AutoId: loggedInUser?.AutoID,
      LoginToken: loggedInUser?.LoginToken,
      AppVersion: loggedInUser?.AppVersion,
      DeviceType: "Web",
      FromDate: formattedFromDate,
      ToDate: formattedToDate,
      TransactionType: "CREDIT_FROM_PAYOUT", //  "TranType": "CREDIT_FROM_PAYOUT",
    };
    console.log("MainLedger", data);
    if (
      JSON.stringify(lastFilter) ===
      JSON.stringify({ formattedFromDate, formattedToDate, tab })
    ) {
      toast.info("No changes in date", { toastId: "maincart" });
      return;
    }
    sendApiRequest(
      "POST",
      "/GetAssociateMainWallet",
      { ...data },
      {
        onStatus3: () => {
          navigate("/login");
        },
        onSuccess: (res) => {
          console.log("mainwallet", res?.Response?.LedgerJson ? JSON.parse(res?.Response?.LedgerJson) : []);
          const Transactions = res?.Response?.LedgerJson ? JSON.parse(res?.Response?.LedgerJson) : [];
          if (Transactions.length === 1) {
            setStartingBalance(Transactions[0]?.Balance || 0);
            setClosingBanlance(Transactions[0]?.Balance || 0);
            return;
          }
          const openingBalance = Transactions.length > 0 ? Transactions[0]?.Balance : 0;
          setStartingBalance(openingBalance);
          const closingBalance = Transactions.length > 0 ? Transactions[Transactions.length - 1]?.Balance : 0;
          setClosingBanlance(closingBalance);
        },
      }
    );
    setPreviousFilter({ formattedFromDate, formattedToDate, tab });
  };
  //discount ledger
  const {
    error: discoutError,
    loading: discoutLoading,
    recallRequest: discoutrecallRequest,
    response: discoutResponse,
    sendApiRequest: discoutSendApiRequest,
    status: discoutStatus,
  } = useApiRequest();
  const getDicountLedger = (From, To, tab) => {
    const formattedFromDate = From ? moment(From).format("DD-MM-YYYY") : "";
    const formattedToDate = To ? moment(To).format("DD-MM-YYYY") : "";
    const data = {
      AutoId: loggedInUser?.AutoID,
      LoginToken: loggedInUser?.LoginToken,
      AppVersion: loggedInUser?.AppVersion,
      DeviceType: "Web",
      FromDate: formattedFromDate,
      ToDate: formattedToDate,
      TransactionType: "CREDIT_FROM_PAYOUT", //  "TranType": "CREDIT_FROM_PAYOUT",
    };
    console.log("discount", data);
    if (
      JSON.stringify(lastFilter) ===
      JSON.stringify({ formattedFromDate, formattedToDate, tab })
    ) {
      toast.info("No changes in date", { toastId: "dicount" });
      return;
    }
    discoutSendApiRequest(
      "POST",
      "/GetAssociateDiscountWallet",
      { ...data },
      {
        onStatus3: () => {
          navigate("/login");
        },
        onSuccess: (res) => {
          console.log("mainwallet", res?.Response?.LedgerJson ? JSON.parse(res?.Response?.LedgerJson) : []);
          const Transactions = res?.Response?.LedgerJson ? JSON.parse(res?.Response?.LedgerJson) : [];
          if (Transactions.length === 1) {
            setStartingBalance(Transactions[0]?.Balance || 0);
            setClosingBanlance(Transactions[0]?.Balance || 0);
            return;
          }
          const openingBalance = Transactions.length > 0 ? Transactions[0]?.Balance : 0;
          setStartingBalance(openingBalance);
          const closingBalance = Transactions.length > 0 ? Transactions[Transactions.length - 1]?.Balance : 0;
          setClosingBanlance(closingBalance);
        },
      }
    );
    setPreviousFilter({ formattedFromDate, formattedToDate, tab });
  };
  //Expence ledger
  const {
    error: expenceError,
    loading: expenceLoading,
    recallRequest: expencerecallRequest,
    response: expenceResponse,
    sendApiRequest: expenceSendApiRequest,
    status: expenceStatus,
  } = useApiRequest();
  // All Wallets Details
  const {
    error: walletsError,
    loading: walletsLoading,
    recallRequest: walletsrecallRequest,
    response: walletsResponse,
    sendApiRequest: walletsSendApiRequest,
    status: walletsStatus,
  } = useApiRequest();
  const getExpenceLedger = (From, To, tab) => {
    const formattedFromDate = From ? moment(From).format("DD-MM-YYYY") : "";
    const formattedToDate = To ? moment(To).format("DD-MM-YYYY") : "";
    const data = {
      AutoId: loggedInUser?.AutoID,
      LoginToken: loggedInUser?.LoginToken,
      AppVersion: loggedInUser?.AppVersion,
      DeviceType: "Web",
      FromDate: formattedFromDate,
      ToDate: formattedToDate,
      TransactionType: "CREDIT_FROM_PAYOUT", //  "TranType": "CREDIT_FROM_PAYOUT",
    };
    console.log("expence", data);

    if (
      JSON.stringify(lastFilter) ===
      JSON.stringify({ formattedFromDate, formattedToDate, tab })
    ) {
      toast.info("No changes in date", { toastId: "expence" });
      return;
    }
    expenceSendApiRequest(
      "POST",
      "/GetAssociateExpenseLedger",
      { ...data },
      {
        onStatus3: () => {
          navigate("/login");
        },
        onSuccess: (res) => {
          console.log("mainwallet", res?.Response?.LedgerJson ? JSON.parse(res?.Response?.LedgerJson) : []);
          const Transactions = res?.Response?.LedgerJson ? JSON.parse(res?.Response?.LedgerJson) : [];
          if (Transactions.length === 1) {
            setStartingBalance(Transactions[0]?.Balance || 0);
            setClosingBanlance(Transactions[0]?.Balance || 0);
            return;
          }
          const openingBalance = Transactions.length > 0 ? Transactions[0]?.Balance : 0;
          setStartingBalance(openingBalance);
          const closingBalance = Transactions.length > 0 ? Transactions[Transactions.length - 1]?.Balance : 0;
          setClosingBanlance(closingBalance);
        },
      }
    );
    setPreviousFilter({ formattedFromDate, formattedToDate, tab });
  };
  //prodiscount ledger
  const {
    error: proDiscountError,
    loading: proDiscountLoading,
    recallRequest: proDiscountrecallRequest,
    response: proDiscountResponse,
    sendApiRequest: proDiscountWalletSendApiRequest,
    status: proDiscountStatus,
  } = useApiRequest();
  const getProDiscountLedger = (From, To, tab) => {
    const formattedFromDate = From ? moment(From).format("DD-MM-YYYY") : "";
    const formattedToDate = To ? moment(To).format("DD-MM-YYYY") : "";
    const data = {
      AutoId: loggedInUser?.AutoID,
      LoginToken: loggedInUser?.LoginToken,
      AppVersion: loggedInUser?.AppVersion,
      DeviceType: "Web",
      FromDate: formattedFromDate,
      ToDate: formattedToDate,
      TransactionType: "CREDIT_FROM_PAYOUT", //  "TranType": "CREDIT_FROM_PAYOUT",
    };
    // console.log("prodiscount", data);

    if (
      JSON.stringify(lastFilter) ===
      JSON.stringify({ formattedFromDate, formattedToDate, tab })
    ) {
      toast.info("No changes in date", { toastId: "prodiscont" });

      return;
    }
    proDiscountWalletSendApiRequest(
      "POST",
      "/GetAssociateProDiscountLedger",
      { ...data },
      {
        onStatus3: () => {
          navigate("/login");
        },
        onSuccess: (res) => {
          console.log("mainwallet", res?.Response?.LedgerJson ? JSON.parse(res?.Response?.LedgerJson) : []);
          const Transactions = res?.Response?.LedgerJson ? JSON.parse(res?.Response?.LedgerJson) : [];
          if (Transactions.length === 1) {
            setStartingBalance(Transactions[0]?.Balance || 0);
            setClosingBanlance(Transactions[0]?.Balance || 0);
            return;
          }
          const openingBalance = Transactions.length > 0 ? Transactions[0]?.Balance : 0;
          setStartingBalance(openingBalance);
          const closingBalance = Transactions.length > 0 ? Transactions[Transactions.length - 1]?.Balance : 0;
          setClosingBanlance(closingBalance);
        },
      }
    );
    setPreviousFilter({ formattedFromDate, formattedToDate, tab });
  };

  // advance ledger
  const [associateWalletBalance, setAssociateWalletBalance] = useState([]);
  const {
    error: advanceError,
    loading: advanceLoading,
    recallRequest: advancerecallRequest,
    response: advanceResponse,
    sendApiRequest: advanceSendApiRequest,
    status: advanceStatus,
  } = useApiRequest();
  const getadvancedLedger = (From, To, tab) => {
    console.log(From, ToDate);

    const formattedFromDate = From ? moment(From).format("DD-MM-YYYY") : "";
    const formattedToDate = To ? moment(To).format("DD-MM-YYYY") : "";
    const data = {
      AutoId: loggedInUser?.AutoID,
      LoginToken: loggedInUser?.LoginToken,
      AppVersion: loggedInUser?.AppVersion,
      DeviceType: "Web",
      FromDate: formattedFromDate,
      ToDate: formattedToDate,
      TransactionType: "CREDIT_FROM_PAYOUT", //  "TranType": "CREDIT_FROM_PAYOUT",
    };
    console.log("advance", data);
    if (
      JSON.stringify(lastFilter) ===
      JSON.stringify({ formattedFromDate, formattedToDate, tab })
    ) {
      toast.info("No changes in date", { toastId: "advance" });
      return;
    }
    advanceSendApiRequest(
      "POST",
      "/GetAssociateAdvanceLedger",
      { ...data },
      {
        onStatus3: () => {
          navigate("/login");
        },
        onSuccess: (res) => {
          console.log("mainwallet", res?.Response?.LedgerJson ? JSON.parse(res?.Response?.LedgerJson) : []);
          const Transactions = res?.Response?.LedgerJson ? JSON.parse(res?.Response?.LedgerJson) : [];
          if (Transactions.length === 1) {
            setStartingBalance(Transactions[0]?.Balance || 0);
            setClosingBanlance(Transactions[0]?.Balance || 0);
            return;
          }
          const openingBalance = Transactions.length > 0 ? Transactions[0]?.Balance : 0;
          setStartingBalance(openingBalance);
          const closingBalance = Transactions.length > 0 ? Transactions[Transactions.length - 1]?.Balance : 0;
          setClosingBanlance(closingBalance);
        },
      }
    );
    setPreviousFilter({ formattedFromDate, formattedToDate, tab });
  };
  const [dates, setDates] = useState([moment(new Date(today.getFullYear(), today.getMonth(), 1)).format("DD-MM-YYYY"), moment(new Date()).format("DD-MM-YYYY")]);

  useEffect(() => {
    getMainLedger(
      dayjs(new Date(today.getFullYear(), today.getMonth(), 1)),
      dayjs(new Date()),
      tab
    );
  }, []);

  const [selected, setSelected] = useState("Current Month");
  // salary Wallet
  const {
    error: salaryError,
    loading: salaryLoading,
    recallRequest: salaryrecallRequest,
    response: salaryResponse,
    sendApiRequest: salaryWalletSendApiRequest,
    status: salaryStatus,
  } = useApiRequest();
  const getSalaryLedger = (From, To, tab) => {
    // console.log(From, ToDate);
    const formattedFromDate = From ? moment(From).format("DD-MM-YYYY") : "";
    const formattedToDate = To ? moment(To).format("DD-MM-YYYY") : "";
    const data = {
      AutoId: loggedInUser?.AutoID,
      LoginToken: loggedInUser?.LoginToken,
      AppVersion: loggedInUser?.AppVersion,
      DeviceType: "Web",
      FromDate: formattedFromDate,
      ToDate: formattedToDate,
      TransactionType: "CREDIT_FROM_PAYOUT", //  "TranType": "CREDIT_FROM_PAYOUT",
    };
    // console.log("advance", data);
    if (
      JSON.stringify(lastFilter) ===
      JSON.stringify({ formattedFromDate, formattedToDate, tab })
    ) {
      toast.info("No changes in date", { toastId: "advance" });
      return;
    }
    salaryWalletSendApiRequest(
      "POST",
      "/GetAssociateSalaryWallet",
      { ...data },
      {
        onStatus3: () => {
          navigate("/login");
        },
        onSuccess: (res) => {
          // console.log("mainwallet", res?.Response?.LedgerJson ? JSON.parse(res?.Response?.LedgerJson) : []);
          const Transactions = res?.Response?.LedgerJson ? JSON.parse(res?.Response?.LedgerJson) : [];
          if (Transactions.length === 1) {
            setStartingBalance(Transactions[0]?.Balance || 0);
            setClosingBanlance(Transactions[0]?.Balance || 0);
            return;
          }
          const openingBalance = Transactions.length > 0 ? Transactions[0]?.Balance : 0;
          setStartingBalance(openingBalance);
          const closingBalance = Transactions.length > 0 ? Transactions[Transactions.length - 1]?.Balance : 0;
          setClosingBanlance(closingBalance);
        },
      }
    );
    setPreviousFilter({ formattedFromDate, formattedToDate, tab });
  };
  const [open, setOpen] = useState(false)
  const handleTab = (tabs) => {
    setFromDate(dayjs(new Date(today.getFullYear(), today.getMonth(), 1)));
    setToDate(dayjs(new Date()));
    setTab(tabs);
    if (tab == tabs) {
      return;
    }
    setSelected("Current Month");
    setPreviousFilter("");
  };
  const dispatch = useDispatch();
  const handleCustomDate = (fromDate, toDate, tabs) => {
    setIsFilter(false)
    const formattedFromDate = fromDate ? moment(fromDate).format("DD-MM-YYYY") : "";
    const formattedToDate = toDate ? moment(toDate).format("DD-MM-YYYY") : "";
    setDates([formattedFromDate, formattedToDate]);
    // console.log("fromDate", fromDate);
    // console.log("toDate", toDate);
    // console.log("tabs", tabs);
    if (tabs == "tab-main-wallet") {
      getMainLedger(fromDate, toDate, tabs);
    } else if (tabs === "tab-discount-wallet") {
      getDicountLedger(fromDate, toDate, tabs);
    } else if (tabs === "tab-expense-wallet") {
      getExpenceLedger(fromDate, toDate, tabs);
    } else if (tabs === "tab-ProDiscount-wallet") {
      getProDiscountLedger(fromDate, toDate, tabs);
    } else if (tabs === "tab-addvanced-wallet") {
      getadvancedLedger(fromDate, toDate, tabs);
    } else if (tabs === "salary_Wallet") {
      getSalaryLedger(fromDate, toDate, tabs);
    }
  };

  const GetAssociateWalletBalance = () => {
    const payload = {
      AutoId: loggedInUser?.AutoID,
      LoginToken: loggedInUser?.LoginToken,
      AppVersion: loggedInUser?.AppVersion,
      DeviceType: "Web",
    };
    walletsSendApiRequest("POST", "/GetAssociateWalletBalance", payload, {
      onSuccess: (res) => {
        setAssociateWalletBalance(res?.Response);
      },
      onStatus3: () => {
        navigate("/login");
      },
    });
  };
  useEffect(() => {
    GetAssociateWalletBalance();
  }, []);

  // console.log("associateWalletBalance", associateWalletBalance);

  const width = useWindowWidth();
  const { profileDetails: profileDetails, loading: l1, error: e1, } = useSelector((state) => state.OrgProfile);
  const { AssociateProfileImage } = JSON.parse(sessionStorage.getItem("loggedInUser"))
  const [isFilter, setIsFilter] = useState(false);

  return (
    <main className="main" id="top">
      <div className="content">
        <div className="row">
          <div className="col-lg-12">
            <div className={`${width > 765 ? "card" : ""}`}>
              <div className="card-body my-wallet">
                <div className="row">
                  {/* Left Sidebar: Wallets */}
                  <div className="col-lg-3 col-xxl-2 col-md-4">
                    <div
                      className={width > 765 ? "wallet-sidebar custom-scroll " : "wallet-sidebar custom-scroll d-flex gap-2"}
                      style={{
                        position: "sticky",
                        top: "80px",
                        maxHeight: "calc(100vh - 80px)",
                        overflowY: "auto",
                        paddingRight: "5px",
                      }}
                    >
                      {[
                        {
                          key: "tab-main-wallet",
                          label: "Main Wallet",
                          balance: associateWalletBalance?.MainWalletBalance,
                          credit: associateWalletBalance?.MainWalletCredit,
                          debit: associateWalletBalance?.MainWalletDebit,
                          className: "wallet-main",
                          icons: "bi bi-briefcase"
                        },
                        {
                          key: "tab-discount-wallet",
                          label: "Discount Wallet",
                          balance: associateWalletBalance?.DiscountWalletBalance,
                          credit: associateWalletBalance?.DiscountWalletCredit,
                          debit: associateWalletBalance?.DiscountWalletDebit,
                          className: "wallet-discount",
                          icons: "bi bi-tag"
                        },
                        {
                          key: "tab-ProDiscount-wallet",
                          label: "ProDiscount Wallet",
                          balance: associateWalletBalance?.ProDiscountWalletBalance,
                          credit: associateWalletBalance?.ProDiscountWalletCredit,
                          debit: associateWalletBalance?.ProDiscountWalletDebit,
                          className: "wallet-prodiscount",
                          icons: "bi bi-star"
                        },
                        {
                          key: "tab-expense-wallet",
                          label: "Expense Wallet",
                          balance: associateWalletBalance?.ExpenseWalletBalance,
                          credit: associateWalletBalance?.ExpenseWalletCredit,
                          debit: associateWalletBalance?.ExpenseWalletDebit,
                          className: "wallet-expense",
                          icons: "bi bi-wallet2"
                        },
                        {
                          key: "tab-addvanced-wallet",
                          label: "Advanced Wallet",
                          balance: associateWalletBalance?.AdvanceWalletBalance,
                          credit: associateWalletBalance?.AdvanceWalletCredit,
                          debit: associateWalletBalance?.AdvanceWalletDebit,
                          className: "wallet-advanced",
                          icons: "bi bi-lightning"
                        },
                        {
                          key: "salary_Wallet",
                          label: "Salary Wallet",
                          balance: associateWalletBalance?.SalaryWalletBalance,
                          credit: associateWalletBalance?.SalaryWalletCredit,
                          debit: associateWalletBalance?.SalaryWalletDebit,
                          className: "wallet-salary",
                          icons: "bi bi-cash-coin"
                        },
                      ].map((wallet, index) => (
                        <div
                          key={index}
                          className={`wallet-card mb-3 shadow ${wallet.className} ${tab === wallet.key ? "active" : ""}`}
                          onClick={() => handleTab(wallet.key)}
                          style={
                            width > 765
                              ? { cursor: "pointer" }
                              : { cursor: "pointer", minWidth: "300px" }
                          }
                        >
                          {/* Header */}
                          <div className="wallet-header d-flex  justify-content-between">
                            <div>
                              <div className="text-start text-color fs-9"  >{wallet.label}</div>
                              <div className="text-start fs-7">{convertToINRFormat(wallet.balance)}</div>
                            </div>
                            <div className="wallet-icon">
                              <span className={`${wallet?.icons}   fs-6`}></span>
                            </div>
                          </div>
                          {/* Credit / Debit */}
                          <div className="wallet-stats d-flex justify-content-between mt-1" >
                            <span className="badge bg-success-subtle text-success rounded-pill fs-10" >
                              Cr {convertToINRFormat(wallet.credit)}
                            </span>
                            <span className="badge bg-danger-subtle text-danger rounded-pill" >
                              Dr {convertToINRFormat(wallet.debit)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Right Content: Transactions */}
                  <div className="col-xxl-10 col-lg-9 col-md-8">
                    <div className="tab-content" id="myTabContent">
                      <div className="tab-pane fade show active">
                        <div className="row column-gap-3   justify-content-between align-items-end mb-4 position-relative" >
                          <div className="col-12  position-sticky" style={{ top: "51px", paddingBottom: "10px", backgroundColor: "var(--bg-white)", zIndex: "1" }}>
                            <div className="row p-0  shadow-sm">
                              <div className="col-xxl-4  ">
                                <ul style={{ paddingLeft: "0px" }}>
                                  <li style={{ listStyleType: "none" }} className="d-flex align-items-center column-gap-2">
                                    <PreviewImage style={{ height: "72px", width: "72px", borderRadius: "4px" }} imgwithUrl={profileDetails?.ProfileImage} />
                                    <div className="d-flex flex-column justify-content-center mt-0">
                                      <div className="fs-7">{associateWalletBalance?.AssociateName}</div>
                                      <span className="f-bold text-info fs-8">
                                        ({loggedInUser?.AssociateCode})
                                      </span>
                                      <span className="fs-9">
                                        {loggedInUser?.AssociateRank}
                                      </span>
                                    </div>
                                  </li>
                                </ul>
                              </div>
                              <div className="col-xxl-4  col-lg-6 col-12">
                                <div className=" d-flex  justify-content-center  ">
                                  <div className="d-flex justify-content-start  px-1 py-2 rounded-3">
                                    {/* Starting Balance */}
                                    <div className="text-center border-end border-start-0 border-black">
                                      <div className="text-uppercase text-color small text-muted fw-semibold me-2">
                                        Starting Balance
                                      </div>
                                      <div style={{ color: "var(--themeColor)" }} className="fs-7 fw-bold  me-2 ">
                                        {convertToINRFormat(startingBanlance)}
                                      </div>
                                      <div className="text-muted text-color small">
                                        {convertInMonthsFormat(dates[0])}
                                      </div>
                                    </div>
                                    {/* Divider */}
                                    {/* <div className="vr mx-4 "></div> */}
                                    {/* Closing Balance */}
                                    <div className="text-center ms-2">
                                      <div className="text-uppercase text-color small text-muted fw-semibold">
                                        Closing Balance
                                      </div>
                                      <div style={{ color: "var(--themeColor)" }} className="fs-7 fw-bold">
                                        {convertToINRFormat(closingBanlance)}
                                      </div>
                                      <div className="text-muted text-color small">
                                        {convertInMonthsFormat(dates[1])}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="col-xxl-4 col-lg-6 col-12  mb-1">
                                <div className="input-group   d-flex justify-content-center input-group-sm date-input-wrapper">
                                  <input
                                    type="text"
                                    className="form-control"
                                    readOnly
                                    value={`${dates[0]} - ${dates[1]}`}
                                  />
                                  <span onClick={() => setIsFilter(!isFilter)} className="input-group-text bg-white">
                                    <i className="bi bi-calendar3 text-danger"></i>
                                  </span>
                                </div>
                                {isFilter && <Sidebar setIsFilter={() => {
                                  setIsFilter();
                                  dispatch(uiAction.setActIndex(prevActIndex.current));
                                }}>
                                  <DateFilterBar
                                    isShow={true}
                                    onGo={
                                      (fromDate, toDate) => {
                                        handleCustomDate(fromDate, toDate, tab)
                                        prevActIndex.current = actIndex;
                                      }
                                    }
                                  />
                                </Sidebar>}
                              </div>
                            </div>
                          </div>
                          {/* Active Wallet Transactions */}
                          {tab === "tab-main-wallet" && response && (
                            <MainWallet
                              loading={loading}
                              lastFilter={lastFilter}
                              response={{
                                lstTransactions: response?.LedgerJson
                                  ? JSON.parse(response?.LedgerJson)
                                  : [],
                              }}
                            />
                          )}
                          {tab === "tab-ProDiscount-wallet" && (
                            <ProDiscount
                              loading={proDiscountLoading}
                              lastFilter={lastFilter}
                              proDiscountResponse={{
                                lstTransactions: proDiscountResponse?.LedgerJson
                                  ? JSON.parse(proDiscountResponse?.LedgerJson)
                                  : [],
                              }}
                            />
                          )}
                          {tab === "tab-discount-wallet" && (
                            <DiscountWallet
                              loading={discoutLoading}
                              lastFilter={lastFilter}
                              discoutResponse={{
                                lstTransactions: discoutResponse?.LedgerJson
                                  ? JSON.parse(discoutResponse?.LedgerJson)
                                  : [],
                              }}
                            />
                          )}
                          {tab === "tab-expense-wallet" && (
                            <ExpenseWallet
                              loading={expenceLoading}
                              lastFilter={lastFilter}
                              expenceResponse={{
                                lstTransactions: expenceResponse?.LedgerJson
                                  ? JSON.parse(expenceResponse?.LedgerJson)
                                  : [],
                              }}
                            />
                          )}
                          {tab === "tab-addvanced-wallet" && (
                            <AddvancedWallet
                              loading={advanceLoading}
                              lastFilter={lastFilter}
                              advanceResponse={{
                                lstTransactions: advanceResponse?.LedgerJson
                                  ? JSON.parse(advanceResponse?.LedgerJson)
                                  : [],
                              }}
                            />
                          )}
                          {tab === "salary_Wallet" && (
                            <Salary_Wallet
                              loading={salaryLoading}
                              lastFilter={lastFilter}
                              salaryResponse={{
                                lstTransactions: salaryResponse?.LedgerJson
                                  ? JSON.parse(salaryResponse?.LedgerJson)
                                  : [],
                              }}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div >
      {
        (loading ||
          expenceLoading ||
          proDiscountLoading ||
          advanceLoading ||
          discoutLoading) && <Loader />
      }
    </main >
  );
};

export default MyWallets;
