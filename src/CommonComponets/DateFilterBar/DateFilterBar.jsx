

// import React, { useEffect } from "react";
// import { DatePicker } from "@progress/kendo-react-dateinputs";
// import { DropDownList } from "@progress/kendo-react-dropdowns";
// import { Button } from "@progress/kendo-react-buttons";
// import { useDateRange } from "../../Hooks/useDatePicker";
// import { toast } from "react-toastify";
// import DateRangeButtons from "../DateRangeButtons";
// const dateOptions = [
//     { label: "Current Month", value: "current_month" },
//     { label: "Last Month", value: "last_month" },
//     { label: "Last 3 Months", value: "last_3_months" },
//     { label: "Last 6 Months", value: "last_6_months" },
//     { label: "Current Fin. Year", value: "current_financial_year" },
//     { label: "Last Year", value: "last_year" },
//     { label: "Last Fin. Year", value: "last_financial_year" },
//     { label: "Custom Range", value: "custom" },
// ];

// const DateFilterBar = ({ onGo }) => {
//     const {
//         fromDate,
//         toDate,
//         rangeLabel,
//         setRange,
//         setCustomRange,
//     } = useDateRange();
//     useEffect(() => {
//         onGo(fromDate, toDate);
//     }, [])
//     const handleClickOnGo = () => {
//         if (rangeLabel === "custom" && (!fromDate || !toDate)) {
//             toast.warn("Please Select Date Range !", {
//                 toastId: "Date"
//             });
//             return
//         }
//         onGo(fromDate, toDate)
//     }
//     return (
{/* <div className={`datePicker`} style={{ display: "flex", alignItems: "center", gap: "16px", margin: "16px 0" }}> */ }


//     <DatePicker
//         format="dd-MM-yyyy"
//         value={fromDate}
//         onChange={(e) => setCustomRange(e.value, toDate)}
//         max={new Date()}
//     />
//     <DatePicker
//         format="dd-MM-yyyy"
//         value={toDate}
//         onChange={(e) => setCustomRange(fromDate, e.value)}
//         max={new Date()}
//     />
//     <DropDownList
//         data={dateOptions}
//         textField="label"
//         dataItemKey="value"
//         value={dateOptions.find(opt => opt.value === rangeLabel)}
//         onChange={(e) => setRange(e.value.value)}
//         style={{ width: 200 }}
//     />
//     <Button
//         themeColor="success"
//         onClick={handleClickOnGo}
//     >
//         GO
//     </Button>
// </div>
//     );
// };
// export default DateFilterBar;



import React, { useEffect } from "react";
import { DatePicker } from "@progress/kendo-react-dateinputs";
import { DropDownList } from "@progress/kendo-react-dropdowns";
import { Button } from "@progress/kendo-react-buttons";
import { useDateRange } from "../../Hooks/useDatePicker";
import { toast } from "react-toastify";
import DateRangeButtons from "../DateRangeButtons";

const dateOptions = [
    { label: "Current Month", value: "current_month" },
    { label: "Last Month", value: "last_month" },
    { label: "Last 3 Months", value: "last_3_months" },
    { label: "Last 6 Months", value: "last_6_months" },
    { label: "Current Fin. Year", value: "current_financial_year" },
    { label: "Last Year", value: "last_year" },
    { label: "Last Fin. Year", value: "last_financial_year" },
    { label: "Custom Range", value: "custom" },
];

const DateFilterBar = ({ onGo, isShow = false }) => {
    const {
        fromDate,
        toDate,
        rangeLabel,
        setRange,
        setCustomRange,
    } = useDateRange();
    useEffect(() => {
        if (isShow) return;
        onGo(fromDate, toDate);
    }, []);

    const handleClickOnGo = () => {
        if (rangeLabel === "custom" && (!fromDate || !toDate)) {
            toast.warn("Please Select Date Range !", {
                toastId: "Date",
            });
            return;
        }
        onGo(fromDate, toDate);
    };
    return (
        <>
            <div className="dateContainer">
                {isShow &&
                    <>
                        <h6>Quick Ranges</h6>
                        <DateRangeButtons onSelect={(label, { from, to }) => {
                            setRange(label);
                            setCustomRange(from, to);
                        }} />
                    </>
                }
                {isShow && <h6 > Custom  Date Range</h6>}
                <div className={`datePicker`} style={{ display: "flex", alignItems: "center", gap: "16px", paddingBottom: "5px" }}>
                    {/* Custom Range DatePickers (always visible) */}
                    <DatePicker
                        format="dd-MM-yyyy"
                        value={fromDate}
                        onChange={(e) => setCustomRange(e.value, toDate)}
                        max={new Date()}
                    />
                    <DatePicker
                        format="dd-MM-yyyy"
                        value={toDate}
                        onChange={(e) => setCustomRange(fromDate, e.value)}
                        max={new Date()}
                    />
                    {/* Conditional Rendering */}
                    {!isShow && < DropDownList
                        data={dateOptions}
                        textField="label"
                        dataItemKey="value"
                        value={dateOptions.find((opt) => opt.value === rangeLabel)}
                        onChange={(e) => setRange(e.value.value)}
                        style={{ width: 200 }}
                    />}
                    <Button themeColor="success" onClick={handleClickOnGo}>
                        GO
                    </Button>
                </div>
            </div >
        </>
    );
};

export default DateFilterBar;




// import React, { useEffect, useRef } from "react";
// import { Button } from "@progress/kendo-react-buttons";
// import { toast } from "react-toastify";

// // import "bootstrap-daterangepicker/daterangepicker.css";
// // import "bootstrap-daterangepicker";

// const dateOptions = [
//     { label: "Today", value: "Today" },
//     { label: "Yesterday", value: "Yesterday" },
//     { label: "Last 7 Days", value: "Last 7 Days" },
//     { label: "Last 30 Days", value: "Last 30 Days" },
//     { label: "This Month", value: "This Month" },
//     { label: "Last Month", value: "Last Month" },
//     { label: "Custom Range", value: "custom" },
// ];

// const DateFilterBar = ({ onGo }) => {
//     const inputRef = useRef(null);
//     const selectedRangeRef = useRef({ start: null, end: null, label: null });

//     useEffect(() => {
//         // Default range: Current Month
//         const defaultOption = "current_month";

//         const getRangeDates = (value) => {
//             const today = moment();
//             let start, end;

//             switch (value) {
//                 case "current_month":
//                     start = moment().subtract(29, "days"); // 29 days ago
//                     end = moment(); // today
//                     break;
//                 case "last_month":
//                     start = moment().subtract(1, "month").startOf("month");
//                     end = moment().subtract(1, "month").endOf("month");
//                     break;
//                 case "last_3_months":
//                     start = moment().subtract(2, "months").startOf("month");
//                     end = today;
//                     break;
//                 case "last_6_months":
//                     start = moment().subtract(5, "months").startOf("month");
//                     end = today;
//                     break;
//                 case "financial_year":
//                     start = moment().month() >= 3
//                         ? moment().month(3).startOf("month")
//                         : moment().month(3).subtract(1, "year").startOf("month");
//                     end = moment().month() >= 3
//                         ? moment().month(2).endOf("month").add(1, "year")
//                         : moment().month(2).endOf("month");
//                     break;
//                 case "custom":
//                     start = null;
//                     end = null;
//                     break;
//                 default:
//                     start = today;
//                     end = today;
//             }

//             return { start, end };
//         };

//         const defaultRange = getRangeDates(defaultOption);

//         $(inputRef.current).daterangepicker(
//             {
//                 startDate: defaultRange.start,
//                 endDate: defaultRange.end,
//                 ranges: {
//                     "Current Month": [getRangeDates("current_month").start, getRangeDates("current_month").end],
//                     "Last Month": [getRangeDates("last_month").start, getRangeDates("last_month").end],
//                     "Last 3 Months": [getRangeDates("last_3_months").start, getRangeDates("last_3_months").end],
//                     "Last 6 Months": [getRangeDates("last_6_months").start, getRangeDates("last_6_months").end],
//                     "Current Fin.. Year": [getRangeDates("financial_year").start, getRangeDates("financial_year").end],
//                 },
//                 buttonClasses: "btn",
//                 applyClass: "btn-primary",
//                 cancelClass: "btn-secondary",
//                 locale: { format: "DD/MM/YYYY" },
//             },
//             function (start, end, label) {
//                 $(inputRef.current).val(start.format("DD/MM/YYYY") + " / " + end.format("DD/MM/YYYY"));
//                 selectedRangeRef.current = { start: start.toDate(), end: end.toDate(), label };
//             }
//         );

//         // Set default value in input
//         if (defaultRange.start && defaultRange.end) {
//             $(inputRef.current).val(defaultRange.start.format("DD/MM/YYYY") + " / " + defaultRange.end.format("DD/MM/YYYY"));
//             selectedRangeRef.current = { start: defaultRange.start.toDate(), end: defaultRange.end.toDate(), label: "Current Month" };
//         }
//     }, []);


//     const handleClickOnGo = () => {
//         const { start, end, label } = selectedRangeRef.current;
//         if (!start || !end) {
//             toast.warn("Please Select Date Range !", { toastId: "Date" });
//             return;
//         }
//         onGo(start, end);
//     };

//     return (
//         <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "nowrap" }}>
//             <input
//                 type="text"
//                 ref={inputRef}
//                 className="form-control shadow-sm"
//                 placeholder="Select date range"
//                 readOnly
//                 style={{ minWidth: "200px", padding: "10px 16px", fontSize: "14px", borderRadius: "25px", border: "1px solid #ced4da", backgroundColor: "#f8f9fa", boxShadow: "0 2px 6px rgba(0,0,0,0.1)", transition: "all 0.2s ease-in-out" }}
//             />
//             <Button
//                 themeColor="success"
//                 onClick={handleClickOnGo}
//                 style={{ borderRadius: "25px", padding: "8px 22px", fontWeight: "500", boxShadow: "0 2px 6px rgba(0,0,0,0.15)", transition: "all 0.2s ease-in-out" }}
//             >
//                 GO
//             </Button>
//         </div>


//     );
// };

// export default DateFilterBar;
