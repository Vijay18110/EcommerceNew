import React, { useEffect, useState } from "react";
import Loader from "../../../../CommonComponets/Loader";
import MainWallet from "./MainWallet";
import ProDiscount from "./ProDiscount";
import DiscountWallet from "./DiscountWallet";
import ExpenseWallet from "./ExpenseWallet";
import AddvancedWallet from "./AddvancedWallet";
import { useNavigate } from "react-router-dom";
import useApiRequest from "../../../../Hooks/apiReq";
import { getCurrentMonth } from "../../../../Utils/getCurrentDate";
import { formatDate } from "../../../../Utils/FormatDate";
import { getLastMonth } from "../../../../Utils/getLastDate";
import { getLastThreeMonth } from "../../../../Utils/LastThreeMonths";
import { getLastSixMonth } from "../../../../Utils/LastSixMonth";
import { getCurrentYear } from "../../../../Utils/getCurrentYear";
import DatePicker1 from "../../../../ExternalLib/DatePicker/DatePicker";
import { customeFormatDate } from "../../../../Utils/CustomeFormatDate";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import { convertToINRFormat } from "../../../../Utils/INRConvert";
import DateFilterBar from "../../../../CommonComponets/DateFilterBar/DateFilterBar";
import moment from "moment";
import { useDateRange } from "../../../../Hooks/useDatePicker";
const EcomMy_wallets = () => {

  const [tab, setTab] = useState("tab-main-wallet");
  const navigate = useNavigate();
  const [lastFilter, setPreviousFilter] = useState("");

  //date logic
  const from = dayjs(new Date());
  const to = dayjs(new Date());
  const today = new Date();
  const [FromDate, setFromDate] = useState(
    dayjs(new Date(today.getFullYear(), today.getMonth(), 1))
  );
  const [ToDate, setToDate] = useState(dayjs(new Date()));
  const [isFromDateChanged, setIsFromDateChanged] = useState(false);
  const [isToDateChanged, setIsToDateChanged] = useState(false);
  const handleFromDate = (event) => {
    setFromDate(event);
    // setIsFromDateChanged(true);
  };

  const handleToDate = async (event) => {
    setToDate(event);
    // setIsToDateChanged(true);
  };

  //main ledger
  const { error, loading, recallRequest, response, sendApiRequest, status } =
    useApiRequest();
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  const getMainLedger = (From, To, tab) => {
    const formattedFromDate = From ? moment(From).format("DD-MM-YYYY") : ""
    const formattedToDate = To ? moment(To).format("DD-MM-YYYY") : ""
    const data = {
      AutoId: loggedInUser?.AutoID,
      LoginToken: loggedInUser?.LoginToken,
      AppVersion: loggedInUser?.AppVersion,
      DeviceType: "Web",
      FromDate: formattedFromDate,
      ToDate: formattedToDate,
      // TransactionType: "CREDIT_FROM_PAYOUT", //  "TranType": "CREDIT_FROM_PAYOUT",
    };
    console.log("MainLedger", data);
    if (
      JSON.stringify(lastFilter) === JSON.stringify({ formattedFromDate, formattedToDate, tab })
    ) {
      toast.info("No changes in date", { toastId: "maincart" });
      return;
    }
    sendApiRequest(
      "POST",
      "/GetAssociateMainLedger",
      { ...data },
      {
        onStatus3: () => {
          navigate("/login");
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
    // let fromdate;
    // let todate;
    // fromdate = FromDate.format("DD-MM-YYYY");
    // todate = ToDate.format("DD-MM-YYYY");
    // if (From) {
    //   fromdate = From.format("DD-MM-YYYY");
    // }
    // if (To) {
    //   todate = To.format("DD-MM-YYYY");
    // }
    // const data = {
    //   AutoId: loggedInUser?.AutoID,
    //   LoginToken: loggedInUser?.LoginToken,
    //   AppVersion: loggedInUser?.AppVersion,
    //   DeviceType: "Web",
    //   FromDate: fromdate,
    //   ToDate: todate,
    //   TransactionType: "CREDIT_FROM_PAYOUT", //  "TranType": "CREDIT_FROM_PAYOUT",
    // };
    const formattedFromDate = From ? moment(From).format("DD-MM-YYYY") : ""
    const formattedToDate = To ? moment(To).format("DD-MM-YYYY") : ""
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
      JSON.stringify(lastFilter) === JSON.stringify({ formattedFromDate, formattedToDate, tab })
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
    // let fromdate;
    // let todate;
    // fromdate = FromDate.format("DD-MM-YYYY");
    // todate = ToDate.format("DD-MM-YYYY");
    // if (From) {
    //   fromdate = From.format("DD-MM-YYYY");
    // }
    // if (To) {
    //   todate = To.format("DD-MM-YYYY");
    // }
    // const data = {
    //   AutoId: loggedInUser?.AutoID,
    //   LoginToken: loggedInUser?.LoginToken,
    //   AppVersion: loggedInUser?.AppVersion,
    //   DeviceType: "Web",
    //   FromDate: fromdate,
    //   ToDate: todate,
    //   TransactionType: "CREDIT_FROM_PAYOUT", //  "TranType": "CREDIT_FROM_PAYOUT",
    // };
    const formattedFromDate = From ? moment(From).format("DD-MM-YYYY") : ""
    const formattedToDate = To ? moment(To).format("DD-MM-YYYY") : ""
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
      JSON.stringify(lastFilter) === JSON.stringify({ formattedFromDate, formattedToDate, tab })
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
    // let fromdate;
    // let todate;
    // fromdate = FromDate.format("DD-MM-YYYY");
    // todate = ToDate.format("DD-MM-YYYY");
    // if (From) {
    //   fromdate = From.format("DD-MM-YYYY");
    // }
    // if (To) {
    //   todate = To.format("DD-MM-YYYY");
    // }
    // const data = {
    //   AutoId: loggedInUser?.AutoID,
    //   LoginToken: loggedInUser?.LoginToken,
    //   AppVersion: loggedInUser?.AppVersion,
    //   DeviceType: "Web",
    //   FromDate: fromdate,
    //   ToDate: todate,
    //   TransactionType: "CREDIT_FROM_PAYOUT", //  "TranType": "CREDIT_FROM_PAYOUT",
    // };
    const formattedFromDate = From ? moment(From).format("DD-MM-YYYY") : ""
    const formattedToDate = To ? moment(To).format("DD-MM-YYYY") : ""
    const data = {
      AutoId: loggedInUser?.AutoID,
      LoginToken: loggedInUser?.LoginToken,
      AppVersion: loggedInUser?.AppVersion,
      DeviceType: "Web",
      FromDate: formattedFromDate,
      ToDate: formattedToDate,
      TransactionType: "CREDIT_FROM_PAYOUT", //  "TranType": "CREDIT_FROM_PAYOUT",
    };
    console.log("prodiscount", data);

    if (
      JSON.stringify(lastFilter) === JSON.stringify({ formattedFromDate, formattedToDate, tab })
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
      }
    );
    setPreviousFilter({ formattedFromDate, formattedToDate, tab });
  };

  // advance ledger
  const [associateWalletBalance, setAssociateWalletBalance] = useState([])
  const {
    error: advanceError,
    loading: advanceLoading,
    recallRequest: advancerecallRequest,
    response: advanceResponse,
    sendApiRequest: advanceSendApiRequest,
    status: advanceStatus,
  } = useApiRequest();
  const getadvancedLedger = (From, To, tab) => {
    console.log(From, ToDate)
    // let fromdate;
    // let todate;
    // fromdate = FromDate.format("DD-MM-YYYY");
    // todate = ToDate.format("DD-MM-YYYY");
    // if (From) {
    //   fromdate = From.format("DD-MM-YYYY");
    // }
    // if (To) {
    //   todate = To.format("DD-MM-YYYY");
    // }
    // const data = {
    //   AutoId: loggedInUser?.AutoID,
    //   LoginToken: loggedInUser?.LoginToken,
    //   AppVersion: loggedInUser?.AppVersion,
    //   DeviceType: "Web",
    //   FromDate: fromdate,
    //   ToDate: todate,
    //   TransactionType: "CREDIT_FROM_PAYOUT", //  "TranType": "CREDIT_FROM_PAYOUT",
    // };
    const formattedFromDate = From ? moment(From).format("DD-MM-YYYY") : ""
    const formattedToDate = To ? moment(To).format("DD-MM-YYYY") : ""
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
      JSON.stringify(lastFilter) === JSON.stringify({ formattedFromDate, formattedToDate, tab })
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
      }
    );
    setPreviousFilter({ formattedFromDate, formattedToDate, tab });
  };

  useEffect(() => {
    getMainLedger(dayjs(new Date(today.getFullYear(), today.getMonth(), 1)), dayjs(new Date()), tab);
  }, []);

  const [selected, setSelected] = useState("Current Month");


  const handleTab = (tabs) => {
    setFromDate(dayjs(new Date(today.getFullYear(), today.getMonth(), 1)))
    setToDate(dayjs(new Date()))
    setTab(tabs);
    if (tab == tabs) {
      return;
    }
    setSelected("Current Month");
    setPreviousFilter("")
    // if (tabs === "tab-main-wallet") {
    //   getMainLedger(dayjs(new Date(today.getFullYear(), today.getMonth(), 1)), dayjs(new Date()), tabs);
    // } else if (tabs === "tab-discount-wallet") {
    //   getDicountLedger(dayjs(new Date(today.getFullYear(), today.getMonth(), 1)), dayjs(new Date()), tabs);
    // } else if (tabs === "tab-expense-wallet") {
    //   getExpenceLedger(dayjs(new Date(today.getFullYear(), today.getMonth(), 1)), dayjs(new Date()), tabs);
    // } else if (tabs === "tab-ProDiscount-wallet") {
    //   getProDiscountLedger(dayjs(new Date(today.getFullYear(), today.getMonth(), 1)), dayjs(new Date()), tabs);
    // } else if (tabs === "tab-addvanced-wallet") {
    //   getadvancedLedger(dayjs(new Date(today.getFullYear(), today.getMonth(), 1)), dayjs(new Date()), tabs);
    // }
  };
  const handleCustomDate = (fromDate, toDate, tabs) => {
    console.log("fromDate", fromDate)
    console.log("toDate", toDate)
    console.log("tabs", tabs)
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
    }
  };


  const GetAssociateWalletBalance = () => {
    const payload =
    {
      AutoId: loggedInUser?.AutoID,
      LoginToken: loggedInUser?.LoginToken,
      AppVersion: loggedInUser?.AppVersion,
      DeviceType: "Web",
    }
    walletsSendApiRequest("POST", "/GetAssociateWalletsBalance", payload, {
      onSuccess: (res) => {
        setAssociateWalletBalance(res?.Response);
      },
      onStatus3: () => {
        navigate("/login");
      },

    })
  }
  useEffect(() => { GetAssociateWalletBalance() }, [])
  // console.log("mainLeader", JSON.parse(response?.LedgerJson))
  return (
    <main class="main" id="top">
      <div class="content">
        <div class="row">
          <div class="col-lg-12">
            <div class="card">
              <div class="card-body my-wallet">
                <div
                  // class="row g-0 overflow-visible-wallet"
                  id="myTab"
                  role="tablist"
                >
                  <div
                    class="col-wallet-lg-3"
                    onClick={() => handleTab("tab-main-wallet")}
                  >
                    <a
                      class={
                        tab == "tab-main-wallet"
                          ? "nav-link active"
                          : "nav-link"
                      }
                    >
                      <span class="uil fs-5 lh-1 uil-wallet"></span>
                      <h1 class="fs-5">{convertToINRFormat(associateWalletBalance?.MainWalletBalance)}</h1>
                      <span class="badge badge-ttpl badge-ttpl-success me-2">
                        Cr {convertToINRFormat(associateWalletBalance?.MainWalletCredit)}
                      </span>
                      <span class="badge badge-ttpl badge-ttpl-danger">
                        Dr {convertToINRFormat(associateWalletBalance?.MainWalletDebit)}
                      </span>
                      <p class="fs-9 mb-0">Main Wallet</p>
                    </a>
                  </div>

                  {/* <div
                    class="col-wallet-lg-3"
                    onClick={() => handleTab("tab-discount-wallet")}
                  >
                    <a
                      class={
                        tab == "tab-discount-wallet"
                          ? "nav-link active"
                          : "nav-link"
                      }
                    >
                      <span class="uil fs-5 lh-1 uil-wallet"></span>
                      <h1 class="fs-5">{convertToINRFormat(associateWalletBalance?.DiscountWalletBalance)}</h1>
                      <span class="badge badge-ttpl badge-ttpl-success me-2">
                        Cr {convertToINRFormat(associateWalletBalance?.DiscountWalletCredit)}
                      </span>
                      <span class="badge badge-ttpl badge-ttpl-danger">
                        Dr {convertToINRFormat(associateWalletBalance?.DiscountWalletDebit)}
                      </span>
                      <p class="fs-9 mb-0">Discount Wallet</p>
                    </a>
                  </div>

                  <div
                    class="col-wallet-lg-3"
                    onClick={() => handleTab("tab-ProDiscount-wallet")}
                  >
                    <a
                      class={
                        tab == "tab-ProDiscount-wallet"
                          ? "nav-link active"
                          : "nav-link"
                      }
                    >
                      <span class="uil fs-5 lh-1 uil-wallet"></span>
                      <h1 class="fs-5">{convertToINRFormat(associateWalletBalance?.ProDiscountWalletBalance)}</h1>
                      <span class="badge badge-ttpl badge-ttpl-success me-2">
                        Cr {convertToINRFormat(associateWalletBalance?.ProDiscountWalletCredit
                        )}
                      </span>
                      <span class="badge badge-ttpl badge-ttpl-danger">
                        Dr {convertToINRFormat(associateWalletBalance?.ProDiscountWalletDebit)}
                      </span>
                      <p class="fs-9 mb-0">ProDiscount</p>
                    </a>
                  </div>

                  <div
                    class="col-wallet-lg-3"
                    onClick={() => handleTab("tab-expense-wallet")}
                  >
                    <a
                      class={
                        tab == "tab-expense-wallet"
                          ? "nav-link active"
                          : "nav-link"
                      }
                    >
                      <span class="uil fs-5 lh-1 uil-wallet"></span>
                      <h1 class="fs-5">{convertToINRFormat(associateWalletBalance?.ExpenseWalletBalance)}</h1>
                      <span class="badge badge-ttpl badge-ttpl-success me-2">
                        Cr {convertToINRFormat(associateWalletBalance?.ExpenseWalletCredit)}
                      </span>
                      <span class="badge badge-ttpl badge-ttpl-danger">
                        Dr {convertToINRFormat(associateWalletBalance?.ExpenseWalletDebit)}
                      </span>
                      <p class="fs-9 mb-0">Expense Wallet</p>
                    </a>
                  </div>

                  <div
                    class="col-wallet-lg-3"
                    onClick={() => handleTab("tab-addvanced-wallet")}
                  >
                    <a
                      class={
                        tab == "tab-addvanced-wallet"
                          ? "nav-link active"
                          : "nav-link"
                      }
                    >
                      <span class="uil fs-5 lh-1 uil-wallet"></span>
                      <h1 class="fs-5">{convertToINRFormat(associateWalletBalance?.AdvanceWalletBalance)}</h1>
                      <span class="badge badge-ttpl badge-ttpl-success me-2">
                        Cr {convertToINRFormat(associateWalletBalance?.AdvanceWalletCredit)}
                      </span>
                      <span class="badge badge-ttpl badge-ttpl-danger">
                        Dr {convertToINRFormat(associateWalletBalance?.AdvanceWalletDebit)}
                      </span>
                      <p class="fs-9 mb-0">Advanced Wallet</p>
                    </a>
                  </div> */}

                </div>
                <div class="tab-content mt-3" id="myTabContent">
                  <div class="tab-pane fade show active">
                    <div class="row g-3 justify-content-between align-items-end mb-4">
                      <div class="col-lg-6">
                        <ul>
                          <li>
                            A/C : {associateWalletBalance?.AssociateName}
                            <span class="f-bold text-info"> ({loggedInUser?.AssociateCode})</span>
                          </li>
                        </ul>
                      </div>
                      {/* <div class="row g-2">
                          <div class="col-lg-3">
                            <DatePicker1
                              max={from}
                              value={FromDate}
                              handleChange={handleFromDate}
                            />
                          </div>
                          <div class="col-lg-3">
                            <DatePicker1
                              max={to}
                              value={ToDate}
                              handleChange={handleToDate}
                            />
                          </div>
                          <div class="col-lg-3">
                            <select
                              onChange={(e) =>
                                handleFilterMainWallet(e.target.value)
                              }
                              class="form-select"
                              value={selected}
                              aria-label="Default select example"
                            >
                              <option value="Current Month">
                                Current Month
                              </option>
                              <option value="Last Month">Last Month</option>
                              <option value="Last 3 Month">
                                Last 3 Month(s)
                              </option>
                              <option value="Last 6 Month">
                                Last 6 Month(s)
                              </option>
                              <option value="Current Financial Year">
                                Current Financial Year
                              </option>
                              <option value="Custom Range">Custom Range</option>
                            </select>
                          </div>
                          <div class="col-lg-1">
                            <button
                              class="btn btn-ttpl-success me-1 mb-1"
                              type="button"
                              onClick={() => handleCustomDate(tab)}
                            >
                              GO
                            </button>
                          </div>
                          <div class="col-lg-2">
                            <button
                              class="btn btn-ttpl-danger me-1 mb-1 w-100"
                              type="button"
                            >
                              Cancel
                            </button>
                          </div>
                        </div> */}
                      <div class="col-lg-6 col-sm-auto">
                        <DateFilterBar onGo={(fromDate, toDate) => handleCustomDate(fromDate, toDate, tab)} />
                      </div>
                      {tab === "tab-main-wallet" && response && (
                        <>
                          <MainWallet lastFilter={lastFilter} response={{ lstTransactions: response?.LedgerJson ? JSON.parse(response?.LedgerJson) : [] }} />
                        </>
                      )}
                      {tab === "tab-ProDiscount-wallet" && (
                        <ProDiscount lastFilter={lastFilter}
                          proDiscountResponse={{ lstTransactions: proDiscountResponse?.LedgerJson ? JSON.parse(proDiscountResponse?.LedgerJson) : [] }}
                        />
                      )}
                      {tab === "tab-discount-wallet" && (
                        <DiscountWallet lastFilter={lastFilter} discoutResponse={{ lstTransactions: discoutResponse?.LedgerJson ? JSON.parse(discoutResponse?.LedgerJson) : [] }} />
                      )}
                      {tab === "tab-expense-wallet" && (
                        <ExpenseWallet lastFilter={lastFilter} expenceResponse={{ lstTransactions: expenceResponse?.LedgerJson ? JSON.parse(expenceResponse?.LedgerJson) : [] }} />
                      )}
                      {tab === "tab-addvanced-wallet" && (
                        <AddvancedWallet lastFilter={lastFilter} advanceResponse={{ lstTransactions: advanceResponse?.LedgerJson ? JSON.parse(advanceResponse?.LedgerJson) : [] }} />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {(loading ||
        expenceLoading ||
        proDiscountLoading ||
        advanceLoading ||
        discoutLoading) && <Loader />}
    </main>
  );
};
export default EcomMy_wallets;
