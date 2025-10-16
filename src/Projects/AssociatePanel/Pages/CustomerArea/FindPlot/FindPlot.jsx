import React, { useEffect, useMemo, useState } from "react";
import InputBox from "../../../../../Shared/InputBox";
import SelectBox from "../../../../../Shared/SelectBox";
import useApiRequest from "../../../../../Hooks/apiReq";
import { useGetDropDownDataOFPLOT } from "../../../../../Hooks/PlotDRop";
import Tooltip from "../../../componets/ToolTip/ToolTip";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { BsInfoCircle } from "react-icons/bs";
import { Pagination } from "../../../componets/Pagination/Pagination";
import Loader from "../../../../../CommonComponets/Loader";
import SelectBoxWithSeach from "../../../../../Shared/SelectBoxWithSearch";
import TitleSection from "../../../../../Shared/TitleSection/TitleSection";
import { ImInfo } from "react-icons/im";
import Select from "react-select";
const FindPlot = () => {
  //-----------All states and function on onChange---------------
  const [lastFilters, setLastFilters] = useState(null);
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  const [currentPage, setCurrentPage] = useState(1);
  const [openToolTip, setOpenToolTip] = useState("");
  const [selectedOption, setSelectedOption] = useState(null);
  const [plot, setPlot] = useState({
    site: "",
    propertyNumber: "",
    available: false,
    booked: false,
    sold: false,
    hold: false,
    block: "",
  });
  const handleChange = (e) => {
    const { id, value, checked } = e.target;
    if (id === "site") {
      setPlot((prev) => ({ ...prev, block: "" }));
    }
    if (id !== "site" && id !== "propertyNumber" && id !== "block") {
      setPlot((prev) => ({ ...prev, [id]: checked === true ? true : false }));
    } else {
      setPlot((prev) => ({ ...prev, [id]: value }));
    }
  };
  //-----------dropdown data for plot finder---------------
  const { dropData: ddlProjectData, loading: ddlProjectLoading } =
    useGetDropDownDataOFPLOT("ddlProject");
  const options = ddlProjectData?.map((item) => ({
    Id: item?.Id,
    Name: item?.Name,
  }));
  //-----------find plot api request---------------
  const { error, loading, response, sendApiRequest } = useApiRequest();
  const handleSubmitDetails = () => {
    const currentFilters = {
      site: plot.site,
      block: plot.block,
      propertyNumber: plot?.propertyNumber,
      status: selectedOption?.map((option) => option.value).join(","),
    };
    if (!Number(currentFilters.site)) {
      toast.error("Site is required");
      return;
    }
    if (JSON.stringify(currentFilters) === JSON.stringify(lastFilters)) {
      toast.info("No changes in filters. Data already fetched.");
      return;
    }
    setCurrentPage(1);
    sendApiRequest(
      "POST",
      "/GetPlotList",
      {
        ProjectID: currentFilters.site,
        AutoId: loggedInUser?.AutoID,
        BlockID: plot?.block || "",
        strPlotNo: currentFilters.propertyNumber,
        ynBookedStatus: currentFilters.status,
        numArea: "",
        numMinArea: "",
        numMaxArea: "",
        BookingType: "",
        DeviceType: "Web",
        AppVersion: loggedInUser?.AppVersion,
        LoginToken: loggedInUser?.LoginToken,
      },
      {
        onSuccess: (res) => {
          console.log(res);
        },
      }
    );
    setLastFilters(currentFilters);
  };
  const [reset, setReset] = useState(false);
  //-----------reset data----------
  const handleReset = () => {
    setReset(true);
    setPlot({
      site: "",
      propertyNumber: "",
      available: false,
      booked: false,
      sold: false,
      hold: false,
    });
    setLastFilters(null); // Clear last filter state
  };

  const { previousPlots, preLength } =
    JSON.parse(sessionStorage.getItem("PreviousFilter")) || {};
  const plotsPerPage = 100;
  const indexOfLastPlot = currentPage * plotsPerPage;
  const indexOfFirstPlot = indexOfLastPlot - plotsPerPage;
  let currentPlots = [];
  currentPlots = (response || previousPlots)?.PlotList?.slice(
    indexOfFirstPlot,
    indexOfLastPlot
  );

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const [HoldPlot, setHolldPlot] = useState({});
  const handleCloseModal = (p) => {
    setHolldPlot(p);
    setOpenModal((pre) => !pre);
  };
  const { dropData: ddlBlockData } = useGetDropDownDataOFPLOT(
    "ddlBlock",
    plot?.site
  );

  const handleResponce = () => {
    sessionStorage.setItem(
      "PreviousFilter",
      JSON.stringify({
        previousPlots: response || previousPlots,
        preLength: response?.PlotList?.length || preLength,
      })
    );
  };
  // ✅ New logic: Auto-load previous filters if returning from HoldPlot
  useEffect(() => {
    const cameFromHoldPlot = sessionStorage.getItem("cameFromHoldPlot");
    if (cameFromHoldPlot === "true") {
      const stored = JSON.parse(sessionStorage.getItem("PreviousFilter"));
      const { LoginToken, AutoID } = JSON.parse(
        sessionStorage.getItem("loggedInUser")
      );

      if (stored && stored.previousPlots) {
        const filters = stored.previousPlots.filters || lastFilters;
        sendApiRequest(
          "POST",
          "/GetPlotList",
          {
            ProjectID: currentFilters.site,
            AutoId: loggedInUser?.AutoID,
            BlockID: "",
            strPlotNo: currentFilters.propertyNumber,
            ynBookedStatus: currentFilters.status,
            numArea: "",
            numMinArea: "",
            numMaxArea: "",
            BookingType: "",
            DeviceType: "Web",
            AppVersion: loggedInUser?.AppVersion,
            LoginToken: loggedInUser?.LoginToken,
          },
          {
            onSuccess: (res) => {
              console.log(res);
            },
          }
        );
      }
      sessionStorage.removeItem("cameFromHoldPlot");
    }
  }, []);

  const colorOptions = [
    { value: "N", label: "available", color: "#198754" }, // success - green
    { value: "Y", label: "booked", color: " #dc3545" }, // info - cyan
    { value: "S", label: "sold", color: "#1f2020ff" }, // danger - red
    { value: "H", label: "hold", color: "#ffc107" }, // warning - yellow
  ];

  const customStyles = {
    option: (provided, state) => ({
      ...provided,
      color: state.data.color,
      backgroundColor: state.isFocused ? "#f8f9fa" : "white",
    }),
    multiValue: (provided, state) => ({
      ...provided,
      backgroundColor: state.data.color + "33", // transparent version for pill
    }),
    multiValueLabel: (provided, state) => ({
      ...provided,
      color: state.data.color,
      fontWeight: "bold",
    }),
    multiValueRemove: (provided, state) => ({
      ...provided,
      color: state.data.color,
      ":hover": { backgroundColor: state.data.color + "77", color: "white" },
    }),
  };

  console.log(selectedOption);
  return (
    <>
      <div className="content">
        <div className="container-fluid">
          <TitleSection text="Find Plots" />

          {/* <div className="h4 mb-3">Customer Area</div> */}
          <div className="row my-2">
            <div className="col-12 col-12 col-lg-2">
              <SelectBoxWithSeach
                id="site"
                label="Select Site"
                options={options}
                value={plot?.site || 0}
                onChange={handleChange}
                required={true}
              />
            </div>
            <div className="col-12 col-12 col-lg-2">
              <SelectBoxWithSeach
                id="block"
                label="Select Block"
                options={ddlBlockData}
                value={plot?.block || 0}
                onChange={handleChange}
              />
            </div>
            <div className="col-12 col-12 col-lg-2">
              <InputBox
                id="propertyNumber"
                type="text"
                placeholder="Property number"
                label="Property No."
                onChange={handleChange}
                value={plot?.propertyNumber}
              />
            </div>
            <div className="col-12 col-lg-6 col-xl-4">
              <div className="d-flex justify-content-between flex-wrap ">
                <div className="pt-0" style={{ width: "420px" }}>
                  <Select
                    minMenuHeight={true}
                    options={colorOptions}
                    value={selectedOption}
                    onChange={setSelectedOption} // automatically updates state
                    styles={customStyles}
                    placeholder="Select status..."
                    getOptionLabel={(option) => (
                      <span
                        style={{
                          color: option.color,
                          fontWeight: "bold",
                        }}
                      >
                        {option.label}
                      </span>
                    )}
                    isMulti
                  />
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-6 col-xl-2">
              <div className="d-flex column-gap-2 justify-content-evenly">
                <button
                  onClick={handleSubmitDetails}
                  class="btn bg-light-subtle text-success border  w-50"
                  style={{ padding: "14px" }}
                >
                  Submit
                </button>
                <button
                  onClick={handleReset}
                  class="btn bg-light-subtle text-danger border w-50"
                >
                  {" "}
                  Reset{" "}
                </button>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-body">

              <div className="row">
                {!loading &&
                  !ddlProjectLoading &&
                  (response?.PlotList?.length > 0 ||
                    previousPlots?.PlotList?.length > 0) ? (
                  currentPlots.map((res, index) => (
                    <div
                      key={index}
                      className={`${res?.ynBookedStatus === "N"
                        ? "bg-success-subtle text-success border d-flex justify-content-between"
                        : res?.ynBookedStatus === "H"
                          ? "bg-warning-subtle text-warning border d-flex justify-content-between"
                          : res?.ynBookedStatus === "Y"
                            ? "bg-danger-subtle text-danger border d-flex  justify-content-end "
                            : "bg-dark-subtle text-dark border d-flex justify-content-between"
                        } col-6 col-md-3  border border-1 p-1 `}
                    >
                      {(res?.ynBookedStatus === "N" ||
                        res?.ynBookedStatus === "H") && (
                          <Tooltip
                            response={res}
                            isOpen={openToolTip === res?.PlotID}
                            text={"Click To Open"}
                          >
                            {openToolTip === res?.PlotID ? (
                              <i
                                onClick={() => setOpenToolTip("")}

                              >
                                <BsInfoCircle size={15} color="black" />
                              </i>
                            ) : (
                              <i
                                onClick={() => setOpenToolTip(res?.PlotID)}
                              >
                                <BsInfoCircle
                                  size={15}
                                  className="text-info"
                                />
                              </i>
                            )}
                          </Tooltip>
                        )}
                      <span>
                        {res.ynBookedStatus === "N" ? (
                          <Link
                            onClick={handleResponce}
                            to={`/find-plots/hold-plot`}
                            state={{
                              plotDetails: JSON.stringify(res),
                              backLink: "/find-plots",
                            }}
                            className="plot-finder-plotno text-success"
                            style={
                              openToolTip === res?.PlotID
                                ? { color: "black" }
                                : {}
                            }
                          >
                            {res?.PlotNo}
                          </Link>
                        ) : (
                          res?.PlotNo
                        )}
                      </span>
                    </div>
                  ))
                ) : !loading && lastFilters ? (
                  <p className="p fs-4 text-danger text-center">
                    No Record Found :)
                  </p>
                ) : (
                  !loading && (
                    <p className="text-info text-center py-2">
                      <ImInfo className="mb-1" />
                      <span>
                        {" "}
                        Select a filter and click on Submit to view plots.
                      </span>
                    </p>
                  )
                )}
                {/* </div> */}
                <div className="col-12">
                  {response?.PlotList?.length > 0 && (
                    <Pagination
                      totalItems={
                        response?.PlotList?.length || preLength || 0
                      }
                      itemsPerPage={100}
                      currentPage={currentPage}
                      onPageChange={paginate}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {(loading || ddlProjectLoading) && <Loader />}
      </div >
    </>
  );
};

export default FindPlot;
