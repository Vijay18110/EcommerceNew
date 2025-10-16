import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import PropertyHeader from '../../Projects/AssociatePanel/componets/HeaderProperty/PropertyHeader';
import EcomHeader from '../../Projects/OrgEcommerce/Componets/HeaderEcom/EcomHeader';
const PrivateRoute = ({ children }) => {
    const navigate = useNavigate();
    const user = JSON.parse(sessionStorage.getItem('loggedInUser'));
    const apptype = sessionStorage.getItem("Apptype");
    useEffect(() => {
        if (!user) {
            navigate('/login', { replace: true });
        }
    }, [])
    return (
        <>
            {apptype === "Business" ? <PropertyHeader /> : <EcomHeader />}
            {/* <Breadcrumb /> */}
            {children}
        </>
    )
}
export default PrivateRoute