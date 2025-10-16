import React, { useEffect } from 'react'
import NoUploaded from '../../../../../../../assets/img/no-images.jpg';
import AadharSec from './KycSectionComponets/AadharSec';
import PanSec from './KycSectionComponets/PanSec';

import BankSec from './KycSectionComponets/BankSec';

import { useDispatch, useSelector } from 'react-redux';
import { fetchKycDetails } from '../../../../../../../Redux/Slices/kycSlice';
import Loader from '../../../../../../../CommonComponets/Loader';

const KYCSection = ({ kycDetails, CustomerLoading }) => {
    const dispatch = useDispatch();

    // useEffect(() => {
    //     if (!kycDetails) dispatch(fetchKycDetails());
    // }, [dispatch, kycDetails]);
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

    const basePaths = {
        aadhar: kycDetails?.AadharFilePath || '',
        pan: kycDetails?.PanFilePath || '',
        bank: kycDetails?.BankFilePath || '',
        noUpload: NoUploaded,
    };

    const sections = [
        {
            title: 'Aadhar Info',
            documentNumber: kycDetails?.AdharNo,
            status: getStatusInfo(kycDetails?.AadharKYCStatus),
            remark: kycDetails?.AadharRemark,
            backImage: [
                kycDetails?.AdharFrontFile
                    ? basePaths.aadhar + kycDetails?.AdharFrontFile
                    : basePaths.noUpload,
                kycDetails?.AdharBackFile
                    ? basePaths.aadhar + kycDetails?.AdharBackFile
                    : basePaths.noUpload,
            ],
            imageKey: 'aadhar',
        },
        {
            title: 'Pan Info',
            value: kycDetails?.PanNo,
            statusInfo: getStatusInfo(kycDetails?.PanKYCStatus),
            remark: kycDetails?.PanRemark,
            images: kycDetails?.PanFile
                ? basePaths.pan + kycDetails?.PanFile
                : basePaths.noUpload,
            imageKey: 'pan',
        },
        {
            title: 'Bank Info',
            value: null,
            statusInfo: getStatusInfo(kycDetails?.BankKYCStatus),
            remark: kycDetails?.BankRemark,
            images: kycDetails?.BankFile
                ? basePaths.bank + kycDetails?.BankFile
                : basePaths.noUpload,
            imageKey: 'bank',
            infoList: [
                { label: 'Account Type', value: kycDetails?.AccountType },
                { label: 'Account Holder Name', value: kycDetails?.AccountHolderName },
                { label: 'Account No', value: kycDetails?.AccountNo },
                { label: 'IFSC code', value: kycDetails?.IFSCCode },
                { label: 'Bank Name', value: kycDetails?.BankName },
                { label: 'File Type', value: kycDetails?.BankFileType },
            ],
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
                    <AadharSec {...sections[0]} isuploadedFront={kycDetails?.AdharFrontFile} isuploadedBack={kycDetails?.AdharBackFile} />
                    <PanSec panData={{
                        isuploaded: kycDetails?.PanFile,
                        panNumber: sections[1]?.value,
                        fileUrl: sections[1]?.images, // or some image url
                        remarks: sections[1]?.remark,
                        status: sections[1]?.statusInfo,// or "Pending", "Approved"
                        title: sections[1]?.title
                    }} />
                    <BankSec
                        data={sections[2]}
                        isuploaded={kycDetails?.BankFile}
                    />


                </div>
            </div>
            {CustomerLoading && <Loader />}
        </>
    )
}

export default KYCSection
