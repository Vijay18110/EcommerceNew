import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import TitleSection from '../../../../../Shared/TitleSection/TitleSection';
import Buttonbox from '../../../../../Shared/ButtonBox/Buttonbox';
import { convertToINRFormat } from '../../../../../Utils/INRConvert';
import InputBox from '../../../../../Shared/InputBox';
import { handleOnlyInputNumber } from '../../../../../Utils/handleOnlyInputNumber';
import SelectBox from '../../../../../Shared/SelectBox';
import Swal from 'sweetalert2';
import useApiRequest from '../../../../../Hooks/apiReq';
import Loader from '../../../../../CommonComponets/Loader';
import BackButton from '../../../../../Shared/BackButton';

const HoldPLot = () => {
    const { error, loading, recallRequest, response, sendApiRequest } = useApiRequest()
    const { error: Werror, loading: WLoading, response: Wres, sendApiRequest: WsendApiRequest, status: Wstatus } = useApiRequest();
    const [remark, setRemark] = React.useState("");
    const [walletType, setWalletType] = React.useState("");
    const handleChange = (name, value) => {
        setWalletType((prev) => value)
    }
    const [isInsufficientAmount, setIsInsufficientAmount] = React.useState(false)
    const navigate = useNavigate();
    console.log(walletType)
    const { state } = useLocation();
    const [plotDetails, setPlotsDetails] = React.useState({});
    const [HoldAmount, setHoldAmount] = React.useState()
    console.log("state", JSON.parse(state?.plotDetails || "[]"));

    useEffect(() => {
        if (state?.plotDetails) {
            setPlotsDetails(JSON.parse(state?.plotDetails || "[]"))
            setHoldAmount(convertToINRFormat(JSON.parse(state?.plotDetails || "[]")?.RequiredAmount)?.replace("₹", "").replace(/,/g, ""))

        } else {
            setPlotsDetails({})
        }
    }, [state])
    const showOtherChargeDesc = (changes) => {
        const otherChargeDesc = changes ? JSON.parse(changes) : []
        if (otherChargeDesc.length > 0) {
            return otherChargeDesc.map((item, index) => {
                // for (const element of item) {
                //     console.log(element)
                // }
                console.log(otherChargeDesc)
                return <small className=' fw-bold fs-10'>{item?.OtherCharges}{index < otherChargeDesc?.length - 1 && ","}</small>;
            }
            )
        }
    }
    const handleConfirm = (plotID) => {
        const { LoginToken, AutoID, AppVersion } = JSON.parse(sessionStorage.getItem("loggedInUser"));
        const payout = {
            AutoId: AutoID,
            DeviceType: "Web",
            AppVersion: AppVersion,
            LoginToken: LoginToken,
            PlotID: plotID,
            HoldAmount: HoldAmount?.replace(/,/g, ""),
            WalletType: walletType,
            Remark: remark
        }
        console.log("payout", payout)
        sendApiRequest("POST", "/HoldNewPlot", payout, {
            onSuccess: (res) => {
                navigate("/find-plots")
            },
            showToast: true
        })
    }
    const HoldPlot = (plotID) => {
        console.log(isInsufficientAmount)
        if (!walletType) {
            Swal.fire({
                icon: 'warning',
                title: 'Please select Wallet',
                showConfirmButton: true,
            })
            return;
        }
        if (walletType === "DISCOUNT_WALLET" && Number(plotDetails?.discountWallet || 0) < Number(plotDetails?.RequiredAmount || 0)) {
            Swal.fire({
                icon: 'warning',
                title: 'Insufficient Amount In Your Discount Wallet',
                showConfirmButton: true,
            })
            return;
        }
        if (walletType === "PRO_DISCOUNT_WALLET" && Number(plotDetails?.ProDiscountWallet || 0) < Number(plotDetails?.RequiredAmount || 0)) {
            Swal.fire({
                icon: 'warning',
                title: 'Insufficient Amount In Your Pro Discount Wallet',
                showConfirmButton: true,
            })
            return;
        }
        const swalWithBootstrapButtons = Swal.mixin({
            customClass: {
                confirmButton: "btn btn-success",
                cancelButton: "btn btn-danger",
            },
            buttonsStyling: false,
        });
        swalWithBootstrapButtons
            .fire({
                title: "Are you sure?",
                text: "You want to hold this Plot!",
                icon: "info",
                showCancelButton: true,
                confirmButtonText: "Yes  ",
                cancelButtonText: "No",
                reverseButtons: true,
                buttonsStyling: { padding: "30px" },
            }).then((result) => {
                if (result.isConfirmed) {
                    handleConfirm(plotID)
                }
            })
    }
    const getWalletDetails = () => {
        const { LoginToken, AutoID, AssociateCode } = JSON.parse(sessionStorage.getItem("loggedInUser"));
        WsendApiRequest("POST", "/GetAssociateWalletBalance", {
            AutoId: AutoID,
            DeviceType: "Web",
            AppVersion: JSON.parse(sessionStorage.getItem("loggedInUser"))?.AppVersion,
            LoginToken: LoginToken
        }, {
            onSuccess: (res) => {
                if (res?.Response
                ) {
                    const walletData = res?.Response || []
                    console.log("walletData", walletData)
                    const discountWallet = walletData?.DiscountWalletBalance
                    const proDiscountWallet = walletData.ProDiscountWalletBalance;
                    if (discountWallet) {
                        setPlotsDetails((prev) => ({
                            ...prev,
                            DiscountWallet: discountWallet || 0
                        }))
                    }
                    if (proDiscountWallet) {
                        setPlotsDetails((prev) => ({
                            ...prev,
                            ProDiscountWallet: proDiscountWallet || 0
                        }))
                    }
                }
            },
            showToast: false
        })
    }
    useEffect(() => {
        getWalletDetails();
    }, [])
    console.log("plotDetails", plotDetails)
    return (
        <div className="content">
            <div className="container-fluid">
                <div className=" d-flex justify-content-between">
                    <TitleSection text={"Hold New Plot"} />
                    <BackButton onClick={() => navigate("/find-plots")} />
                </div>
                <div className="card my-3">
                    <div className="card-body">
                        <div className="  " tabIndex="-1" role="dialog">
                            <div className="row g-3">
                                {/* Left Card */}
                                <div className="col-md-6">
                                    <div className="card h-100 shadow-sm border-0">
                                        <div
                                            className="card-header bg-gradient text-white fw-bold"
                                            style={{ backgroundColor: "#222823" }}
                                        >
                                            {plotDetails?.ProjectName} - {plotDetails?.PlotNo}
                                        </div>
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between mb-2">
                                                <span className="fw-semibold">Project Name</span>
                                                <span>{plotDetails?.ProjectName}</span>
                                            </div>
                                            <div className="d-flex justify-content-between mb-2">
                                                <span className="fw-semibold">Block Name</span>
                                                <span className=' badge bg-dark'>{plotDetails?.BlockName}</span>
                                            </div>
                                            <div className="d-flex justify-content-between mb-2">
                                                <span className="fw-semibold">Area</span>
                                                <span>{plotDetails?.PlotArea} sqft</span>
                                            </div>
                                            <div className="d-flex justify-content-between mb-2">
                                                <span className="fw-semibold">Base Price @{plotDetails?.RatePerSQFT}/sqft</span>
                                                {plotDetails?.RatePerSQFT && <span>{convertToINRFormat(plotDetails?.RatePerSQFT * plotDetails?.PlotArea)} </span>}
                                            </div>
                                            <div className="d-flex justify-content-between mb-2">
                                                <span className="fw-semibold">PLC Charges</span>
                                                {plotDetails?.PLCCharge && <span>{convertToINRFormat(plotDetails?.PLCCharge)}</span>}
                                            </div>
                                            <hr />
                                            <div className="d-flex justify-content-between fw-bold text-dark fs-6">
                                                <strong className='textColor'>Total Cost</strong>
                                                <span className='badge bg-success'>{convertToINRFormat(parseInt(plotDetails?.DevelopmentAmt) + parseInt(plotDetails?.PlotCost) + parseInt(plotDetails?.PLCCharge))}</span>
                                            </div>
                                            <div className="d-flex justify-content-between mt-2 fw-bold text-dark">
                                                <span className='textColor'>Required Hold Amount</span>
                                                {plotDetails?.RequiredAmount && <span className=' badge bg-danger'>{convertToINRFormat(plotDetails?.RequiredAmount)}</span>}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* Right Card */}
                                <div className="col-md-6">
                                    <div className="card h-100 shadow-sm border-0">
                                        <div
                                            className="card-header bg-gradient text-white fw-bold"
                                            style={{ backgroundColor: "#222823" }}
                                        >
                                            Hold Plot
                                        </div>
                                        <div className="card-body">
                                            <div className="mb-3">
                                                <InputBox
                                                    label="Required Hold Amount"
                                                    value={HoldAmount}
                                                    disabled={true}
                                                    type="text"
                                                    onkeydown={handleOnlyInputNumber}
                                                    required={true}
                                                    onChange={(e) => setHoldAmount(e.target.value)}
                                                />

                                            </div>
                                            <div className="mb-3">
                                                <SelectBox
                                                    options={[
                                                        { Name: "--Select Wallet--", Id: "" },
                                                        { Name: "Discount Wallet", Id: "DISCOUNT_WALLET" },
                                                        { Name: "Pro Discount Wallet", Id: "PRO_DISCOUNT_WALLET" },
                                                    ]}
                                                    label="Wallet"
                                                    name="walletType"
                                                    id="walletType"
                                                    type="text"
                                                    disabled={false}
                                                    isSearchable={false}
                                                    isClearable={false}
                                                    value={walletType}
                                                    onChange={(e) => handleChange(e.target.id, e.target.value)}
                                                    placeholder="--Select Wallet--"
                                                    required={true}
                                                />
                                            </div>
                                            <div className="mb-3">
                                                <div className="form-floating">
                                                    <label className="form-label fw-semibold">Remark</label>
                                                    <textarea onChange={(e) => setRemark(e.target.value)} className="form-control" rows="2"></textarea>
                                                </div>
                                            </div>
                                            <div className="mb-3">
                                                <WalletAmountButton {...{ walletType, plotDetails, setIsInsufficientAmount }} />
                                            </div>
                                            <Buttonbox handleClick={() => HoldPlot(plotDetails?.PlotID)} className="btn w-100 text-white fw-semibold" removeIcon={true} text=" Confirm" re />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {loading && <Loader />}
        </div>
    )
}

export default HoldPLot



const WalletAmountButton = ({ walletType, plotDetails }) => {
    const getWalletLabel = () => {
        if (walletType === "DISCOUNT_WALLET") return "Discount Wallet";
        if (walletType === "PRO_DISCOUNT_WALLET") return "Pro Discount Wallet";
        return "";
    };

    const getWalletValue = () => {
        if (walletType === "DISCOUNT_WALLET") {

            return plotDetails?.discountWallet || 0
        }
        if (walletType === "PRO_DISCOUNT_WALLET") {

            return plotDetails?.ProDiscountWallet || 0
        }
        return "";
    };
    const label = getWalletLabel();
    const value = getWalletValue();
    return (
        <div className="mt-3">
            <button
                type="button"
                className="btn w-100 d-flex bg-gradient justify-content-between align-items-center fw-semibold shadow-sm"
                style={{
                    backgroundColor: "#222823",
                    color: "#fff",
                    borderRadius: "12px",
                    padding: "12px 18px",
                    fontSize: "15px",
                }}
            >
                {!walletType ? <div className='text-warning  text-center d-block '  >
                    Select Wallet to see Available Amount
                </div> :
                    <>
                        <span>Available Amount in {label}</span>

                        <span className="badge bg-success text-white fw-bold px-3 py-2 rounded-pill">
                            ₹ {value}
                        </span>

                    </>
                }
            </button>
            {!value && walletType && <small className=' text-danger fw-bold'>{`Insufficient Amount In Your ${walletType}`}</small>}
        </div>
    );
};

