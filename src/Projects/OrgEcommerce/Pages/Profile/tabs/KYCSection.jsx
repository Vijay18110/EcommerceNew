import React, { useEffect } from 'react'
import NoUploaded from '../../../../../assets/img/no-images.jpg';
import AadharSec from './KycSectionComponets/AadharSec';
import PanSec from './KycSectionComponets/PanSec';
import NomineeSec from './KycSectionComponets/NomineeSec';
import BankSec from './KycSectionComponets/BankSec';
import GstSec from './KycSectionComponets/GstSec';
import ReraSec from './KycSectionComponets/ReraSec';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../../../../../CommonComponets/Loader';
import { fetchKycDetails } from '../../../../../Redux/Slices/OrgkycSlice';
const KYCSection = () => {
    const dispatch = useDispatch();
    const { kycDetails, loading } = useSelector((state) => state.kycOrg);
    useEffect(() => {
        dispatch(fetchKycDetails());
    }, [dispatch]);
    console.log(kycDetails)
    const getStatusInfo = (status) => {
        switch (status) {
            case 'A':
                return 'Approved'
            case 'P':
                return 'Pending'
            case 'R':
                return 'Rejected'
            default:
                return 'Not Uploaded'
        }
    };

    const sections = [
        {
            title: 'Aadhar Info',
            documentNumber: kycDetails?.AdharNo,
            status: getStatusInfo(kycDetails?.AadharKYCstatus),
            remark: kycDetails?.AadharRemark,
            backImage:
                [kycDetails?.AdharFrontFile ? kycDetails?.AdharFrontFile : NoUploaded, kycDetails?.AdharBackFile ? kycDetails?.AdharBackFile : NoUploaded],
            imageKey: 'aadhar',
        },
        {
            title: 'Pan Info',
            value: kycDetails?.PanNo,
            statusInfo: getStatusInfo(kycDetails?.PanKYCstatus),
            remark: kycDetails?.PanRemark,
            images: kycDetails?.PanFile ? kycDetails?.PanFile : "",
            imageKey: 'pan',
        },
        {
            title: 'Bank Info',
            value: null,
            statusInfo: getStatusInfo(kycDetails?.BankKYCstatus),
            remark: kycDetails?.BankRemark,
            images: kycDetails?.BankFile ? kycDetails?.BankFile : "",
            imageKey: 'bank',
            infoList: [
                { label: 'Account Type', value: kycDetails?.AccountType },
                { label: 'Account Holder Name', value: kycDetails?.AccountHolderName },
                { label: 'Account No', value: kycDetails?.AccountNo },
                { label: 'IFSC code', value: kycDetails?.IFSCcode },
                { label: 'Bank Name', value: kycDetails?.BankName },
                { label: 'File Type', value: kycDetails?.BankFileType },
            ],
        },
        {
            title: 'Nominee Info',
            value: null,
            statusInfo: getStatusInfo(kycDetails?.NomineeKYCstatus),
            remark: kycDetails?.NomineeRemark,
            images: kycDetails?.NomineeFile
                ? kycDetails?.NomineeFile.split(',').filter(Boolean)
                : [],
            imageKey: 'nominee',
            infoList: [
                { label: 'Nominee', value: kycDetails?.NomineeName },
                { label: 'Age', value: kycDetails?.NomineeAge },
                { label: 'Relation', value: kycDetails?.Relation },
            ],
        },
        {
            title: 'GST Info',
            statusInfo: getStatusInfo(kycDetails?.GSTKYCstatus),
            images: kycDetails?.GSTFile ? kycDetails?.GSTFile : NoUploaded,
            remark: kycDetails?.GSTRemark,
            infoList: [{ label: 'GST No', value: kycDetails?.GstNo }]
        },
        {
            title: 'RERA Info',
            statusInfo: getStatusInfo(kycDetails?.RERAKYCstatus),
            images: kycDetails?.RERACertificate ? kycDetails?.RERACertificate : NoUploaded,
            remark: kycDetails?.RERARemark,
            infoList: [{ label: 'RERA Number', value: kycDetails?.RERANo }]
        },

    ];

    return (
        <>
            <div class="" id="MyKYC" role="tabpanel" aria-labelledby="contact-tab">
                <div class="d-flex justify-content-between">
                    <div>
                        <h5 class="mb-4">My Personal KYC Details</h5>
                    </div>
                </div>
                <div class="row">
                    <AadharSec {...sections[0]} />
                    <PanSec panData={{
                        panNumber: sections[1]?.value,
                        fileUrl: sections[1]?.images, // or some image url
                        remarks: sections[1]?.remark,
                        status: sections[1]?.statusInfo,// or "Pending", "Approved"
                        title: sections[1]?.title
                    }} />
                    <BankSec
                        data={sections[2]}
                    />
                    <NomineeSec
                        data={sections[3]}
                    />
                    <GstSec
                        data={sections[4]}

                    />
                    <ReraSec
                        data={sections[5]}
                    />
                    <div class="col-xxl-6 col-md-6 mb-3">
                        <div class="progress-project-box">
                            <div class={`list-box ${kycDetails?.IsAdharPanLinked === "Y" ? "title-line-success" : "title-line-danger"}  title-line-info2`}>
                                <div class="header-top">
                                    <h6 class="fs-7">Is Aadhar & Pan Linked</h6>
                                    <span class={`badge ${kycDetails?.IsAdharPanLinked === "Y" ? "text-bg-success" : " text-bg-danger"}`}>{kycDetails?.IsAdharPanLinked == "Y" ? "Linked" : "Not Linked"}</span>
                                </div>
                                <div class="project-body">
                                    <div class="common-f-start">
                                        <div class="row">
                                            <div class="col-sm-12">
                                                <div class="bank-info">
                                                    <ul>
                                                        <li>
                                                            <strong>Aadhar Number : </strong> {kycDetails?.AdharNo}
                                                        </li>
                                                        <li>
                                                            <strong>PanNo : </strong> {kycDetails?.PanNo}
                                                        </li>

                                                    </ul>
                                                </div>
                                            </div>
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
    )
}

export default KYCSection
