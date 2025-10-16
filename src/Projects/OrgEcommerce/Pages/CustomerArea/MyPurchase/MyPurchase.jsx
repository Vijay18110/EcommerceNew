import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useApiRequest from "../../../../../Hooks/apiReq";
import Loader from "../../../../../CommonComponets/Loader";
import SelectBox from "../../../../../Shared/SelectBox";
import InputBox from "../../../../../Shared/InputBox";
import { isWithinLast15Days, isWithinLast30Days } from "../../../../../Utils/checkDateWithin";
import TitleSection from "../../../../../Shared/TitleSection/TitleSection";
import { convertToINRFormat } from "../../../../../Utils/INRConvert";
import { useTransition } from "react";
import SpinnerLoader from "../../../../../CommonComponets/SpinnerLoader";
const filterOptions = [
    { Id: "All", Name: "All" },
    { Id: 1, Name: "Last 15 Days" },
    { Id: 2, Name: "Last 30 Days" },
    { Id: "P", Name: "placed" },
    { Id: "Packed", Name: "Packed" },
    { Id: "Dis", Name: "Dispatched" },
    { Id: "D", Name: "Delivered" },
    { Id: "C", Name: "Cancelled" },
];
const MyPurchage = () => {
    const [isFiltering, startTransition] = useTransition()
    const [recentOrders, setRecentOrders] = useState([]);
    const [firstCallData, setFirstCallData] = useState([]);
    const { error, loading, recallRequest, response, sendApiRequest, status } =
        useApiRequest();
    const navigate = useNavigate();
    const [ordersList, setOrdersData] = useState([]);
    const getCustomerList = () => {
        const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
        const data = {
            AssoCode: loggedInUser?.AssociateCode,
            LoginToken: loggedInUser?.LoginToken,
            AppVersion: loggedInUser?.AppVersion,
            DeviceType: "Web",
            Mode: "SELECT",
            CustName: "",
            OrderID: ""
        };
        sendApiRequest(
            "POST",
            "/GetOrderList",
            { ...data },
            {
                onSuccess: (res) => {
                    console.log(res)
                    const RecentCustomers = res?.Response?.AssoOrderListData?.filter((item) => isWithinLast30Days(item.OrderDate))
                    setRecentOrders(RecentCustomers);
                    setOrdersData(res?.Response?.AssoOrderListData);
                },
                onStatus3: () => {
                    navigate("/login");
                },
            }
        );
    };
    useEffect(() => {
        getCustomerList();
    }, []);
    const [search, setSearch] = useState(null);
    const handleSearching = (value, name) => {
        startTransition(() => {
            setSearch(value)
            if (!value.trim()) {
                setOrdersData(response?.AssoOrderListData);
                return;
            }
            const filterdata = response?.AssoOrderListData.filter((item) => {
                return (
                    item?.CustomerName.toLowerCase()?.includes(value.toLowerCase()) ||
                    item?.OrderNo?.toLowerCase()?.includes(value.toLowerCase())
                );
            });
            setOrdersData(filterdata);
        })
    };
    //debouncing search
    const [sortState, setSortState] = useState("original");
    const [selected, setSelected] = useState("")
    const handleStatusChange = (sortBy) => {
        startTransition(() => {
            setSearch("")
            setSelected(sortBy)
            if (sortBy === "All") {
                setOrdersData(response?.AssoOrderListData || []);
                return
            }
            if (sortBy === "D") {
                const filteredData = response?.AssoOrderListData?.filter((item) => item.OrderStatus === "Delivered");
                setOrdersData(filteredData);
                return
            }
            if (sortBy === "Dis") {
                const filteredData = response?.AssoOrderListData?.filter((item) => item.OrderStatus === "Dispatched");
                setOrdersData(filteredData);
                return
            }
            if (sortBy === "P") {
                const filteredData = response?.AssoOrderListData?.filter((item) => item.OrderStatus === "Placed");
                setOrdersData(filteredData);
                return
            }
            if (sortBy === "Packed") {
                const filteredData = response?.AssoOrderListData?.filter((item) => item.OrderStatus === "Packed");
                setOrdersData(filteredData);
                return
            }
            if (sortBy === "C") {
                const filteredData = response?.AssoOrderListData?.filter((item) => item.OrderStatus === "Cancelled");
                setOrdersData(filteredData);
                return
            }
            if (sortBy == 1) {
                const filteredData = response?.AssoOrderListData?.filter((item) => isWithinLast15Days(item.OrderDate));
                setOrdersData(filteredData);
                return
            }
            if (sortBy == 2) {
                const filteredData = response?.AssoOrderListData?.filter((item) => isWithinLast30Days(item.OrderDate));
                setOrdersData(filteredData);
                return
            }
        })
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
                                    ({ordersList?.length})
                                </span>
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link">
                                <span>Recent Customers </span>
                                <span class="text-body-tertiary fw-semibold">({recentOrders?.length})</span>
                            </a>
                        </li>
                    </ul>
                    <div
                        id="products"
                        data-list='{"valueNames":["customer","email","total-orders","total-spent","city","last-seen","last-order"],"page":10,"pagination":true}'
                    >
                        <div class="mb-4">


                            <div className="row">
                                <div className="col-sm-6 col-lg-4">
                                    <InputBox
                                        id="subject"
                                        type="search"
                                        onChange={(e) => handleSearching(e.target.value, "")}
                                        value={search}
                                        placeholder="Search  by customers name or order No"
                                        label="Search  by customers name or order No"
                                    />
                                </div>
                                <div className="col-sm-6 col-md-6 col-lg-4  my-1 my-sm-0 ">
                                    <SelectBox
                                        label="Filter"
                                        options={filterOptions}
                                        value={selected}
                                        onChange={(e) => handleStatusChange(e.target.value)}
                                    />
                                </div>
                            </div>



                        </div>

                        <div className="row">
                            <div className="col-12">
                                <div className="card px-2">
                                    {isFiltering && <SpinnerLoader />}

                                    <div class="simplebar-wrapper" style={{ margin: "0px -4px" }}>
                                        <div class="simplebar-height-auto-observer-wrapper">
                                            <div class="simplebar-height-auto-observer"></div>
                                        </div>
                                        <div class="simplebar-mask">
                                            <div
                                                class="simplebar-offset"
                                                style={{ right: "0px", bottom: "0px" }}
                                            >
                                                <div
                                                    class="simplebar-content-wrapper"
                                                    tabindex="0"
                                                    role="region"
                                                    aria-label="scrollable content"
                                                    style={{ height: "auto", overflow: "hidden" }}
                                                >
                                                    <div
                                                        class="simplebar-content table-responsive"
                                                        style={{ padding: "0px 4px" }}
                                                    >
                                                        <table class="table table-sm fs-9 mb-0">
                                                            <thead>
                                                                <tr>
                                                                    <th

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
                                                                        Order Number
                                                                    </th>
                                                                    <th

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
                                                                        InVoice No.
                                                                    </th>
                                                                    <th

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
                                                                        Order Date
                                                                    </th>
                                                                    <th
                                                                        className={
                                                                            sortState === "original"
                                                                                ? "sort align-middle pe-3"
                                                                                : sortState === "asc"
                                                                                    ? "sort asc align-middle pe-3"
                                                                                    : "sort desc align-middle pe-3"
                                                                        }

                                                                        scope="col"

                                                                        style={{ width: "20%" }}
                                                                    >
                                                                        Order Value (Rs)
                                                                    </th>
                                                                    <th
                                                                        class=" align-middle text-center ps-3"
                                                                        scope="col"

                                                                        style={{ width: "10%" }}
                                                                    >
                                                                        {/* DOB */}
                                                                        Order Value (PV)
                                                                    </th>
                                                                    <th
                                                                        class=" align-middle text-center ps-3"
                                                                        scope="col"

                                                                        style={{ width: "10%" }}
                                                                    >
                                                                        {/* DOB */}
                                                                        Total Qty.
                                                                    </th>
                                                                    <th
                                                                        class=" align-middle text-center ps-7"
                                                                        scope="col"

                                                                        style={{ width: "20%" }}
                                                                    >
                                                                        Customer Name
                                                                    </th>
                                                                    <th
                                                                        class=" align-middle text-center"
                                                                        scope="col"
                                                                        data-sort="last-seen"
                                                                        style={{ width: "15%" }}
                                                                    >
                                                                        Order Status
                                                                    </th>
                                                                </tr>
                                                            </thead>
                                                            <tbody class="list" id="customers-table-body">
                                                                {/* <tr>
                                                                <td className=" text-bg-success text-center fs-8" colSpan={6}>Self Customer Details</td>
                                                            </tr> */}

                                                                {ordersList?.length > 0 ?
                                                                    ordersList.map((item, index) => {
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

                                                                                        <span className="badge bg-org fw-bold fs-10">{item?.OrderNo}</span>
                                                                                    </div>
                                                                                </td>
                                                                                <td class="customer align-middle white-space-nowrap pe-3">
                                                                                    <div
                                                                                        class="d-flex align-items-center text-body-emphasis"
                                                                                    // href="../../../apps/e-commerce/admin/customer-details.html"
                                                                                    >

                                                                                        {item?.InvoiceNo ? <span className="badge bg-warning fw-bold fs-10">{item?.InvoiceNo}</span> : "----"}
                                                                                    </div>
                                                                                </td>
                                                                                <td class="email align-middle  white-space-nowrap pe-3">

                                                                                    <p>
                                                                                        {item?.OrderDate}
                                                                                    </p>
                                                                                </td>
                                                                                <td class="email align-middle white-space-nowrap pe-3">
                                                                                    {item?.OrderValue ? <span>{convertToINRFormat(item?.OrderValue)}</span> : "---"}
                                                                                </td>
                                                                                <td class="city align-middle white-space-nowrap text-body-highlight ps-7">
                                                                                    {item?.OrderPV ? convertToINRFormat(item?.OrderPV)?.replace("₹", "") : "---"}
                                                                                </td>
                                                                                <td class="city align-middle white-space-nowrap text-body-highlight ps-7">
                                                                                    {item?.TotalQuantity ? (item?.TotalQuantity) : "---"}
                                                                                </td>
                                                                                <td class="last-seen align-middle white-space-nowrap text-body-tertiary text-center">
                                                                                    <span className=" fw-bold">
                                                                                        {item?.CustomerName} (<strong className=" fw-bolder">{item?.CustomerCode}</strong>)
                                                                                    </span>
                                                                                </td>
                                                                                <td class="last-order align-middle white-space-nowrap text-body-tertiary text-center">
                                                                                    {item?.OrderStatus === "Delivered" ? (
                                                                                        <span className="bg-success text-white px-4 rounded-1 py-1 border-0">
                                                                                            {item?.OrderStatus}
                                                                                        </span>
                                                                                    ) : item?.OrderStatus === "Cancelled" ? (
                                                                                        <span className="bg-danger text-white px-4 rounded-1 py-1 border-0">
                                                                                            {item?.OrderStatus}
                                                                                        </span>
                                                                                    ) : item?.OrderStatus === "Packed" ? (
                                                                                        <span className="bg-primary text-white px-4 rounded-1 py-1 border-0">
                                                                                            {item?.OrderStatus}
                                                                                        </span>
                                                                                    ) : item?.OrderStatus === "Dispatched" ? (
                                                                                        <span className="bg-warning text-white px-4 rounded-1 py-1 border-0">
                                                                                            {item?.OrderStatus}
                                                                                        </span>
                                                                                    ) : (
                                                                                        <span className="bg-info  text-white px-4 rounded-1 py-1 border-0">
                                                                                            {item?.OrderStatus}
                                                                                        </span>
                                                                                    )}
                                                                                </td>
                                                                            </tr>
                                                                        );
                                                                    }) : <td colSpan={6} className=" text-danger text-center fs-7"> No Orders Found:)</td>}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        class="simplebar-track simplebar-horizontal"
                                        style={{ visibility: "hidden" }}
                                    >
                                        <div
                                            class="simplebar-scrollbar"
                                            style={{ width: "0px", display: "none" }}
                                        ></div>
                                    </div>
                                    <div
                                        class="simplebar-track simplebar-vertical"
                                        style={{ visibility: "hidden" }}
                                    >
                                        <div
                                            class="simplebar-scrollbar"
                                            style={{ height: "0px", display: "none" }}
                                        ></div>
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

export default MyPurchage;
