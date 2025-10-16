import React, { lazy, Suspense } from "react";
import Loader from "../CommonComponets/Loader";

// Helper wrapper
const Loadable = (Component) => (props) => (
    <Suspense fallback={<Loader />}>
        <Component {...props} />
    </Suspense>
);

// Lazy components
const DashboardToggle = lazy(() => import("./Pages/Toggle/Toggle"));
const DashboardBisiness = lazy(() => import("./Projects/AssociatePanel/Pages/Dashboard"));
const PrivateRoute = lazy(() => import("./Routes/Private/PrivateRoute"));
const OtpVerification = lazy(() => import("./CommonComponets/OtpVerification/OtpVerification"));
const ForgetPassword = lazy(() => import("./CommonComponets/GetPassword/ForgetPassword"));
const ChangePassword = lazy(() => import("./CommonComponets/ChangePassword/ChangePassword"));
const MyWallets = lazy(() => import("./Projects/AssociatePanel/Pages/MyWallets/MyWallets"));
const TeamTeeeView = lazy(() => import("./Projects/AssociatePanel/Pages/TeamTreeView/TeamTreeView"));
const Profile = lazy(() => import("./Projects/AssociatePanel/Pages/Profile/Profile"));
const BussinessCustomerList = lazy(() => import("./Projects/AssociatePanel/Pages/CustomerArea/BussinessCustomerList/BussinessCustomerList"));
const CustomerDetails = lazy(() => import("./Projects/AssociatePanel/Pages/CustomerArea/BussinessCustomerDetails/BussinessCustomerDetails"));
const AddAssociate = lazy(() => import("./Projects/AssociatePanel/Pages/TeamArea/Associate/AddAssociate"));
const AddCustomer = lazy(() => import("./Projects/AssociatePanel/Pages/CustomerArea/AddCustomer/AddCustomer"));
const RequestSiteVisit = lazy(() => import("./Projects/AssociatePanel/Pages/SiteVisitArea/RequestSiteVisit/RequestSiteVisit"));
const CreateSupportTicket = lazy(() => import("./Projects/AssociatePanel/Pages/SupportTicketArea/CreateSupportTicket"));
const RecursiveBusiness = lazy(() => import("./Projects/AssociatePanel/Pages/MyReport/MyBusiness/MyBussinessRecussive"));
const FindPlot = lazy(() => import("./Projects/AssociatePanel/Pages/CustomerArea/FindPlot/FindPlot"));
const SiteVisitList = lazy(() => import("./Projects/AssociatePanel/Pages/SiteVisitArea/SiteVisitList/SiteVisitList"));
const SupportTicketlists = lazy(() => import("./Projects/AssociatePanel/Pages/SupportTicketArea/SupportTicketList/SupportTicketlists"));
const MySponsorLine = lazy(() => import("./Projects/AssociatePanel/Pages/TeamArea/MySponsorLine/MySponsorLine"));
const TeamLevelView = lazy(() => import("./Projects/AssociatePanel/Pages/TeamTreeLevelView/TeamlevelView"));
const MyHoldPlotLists = lazy(() => import("./Projects/AssociatePanel/Pages/CustomerArea/MyHoldPlotLists/MyHoldPlotLists"));
const Withdrallists = lazy(() => import("./Projects/AssociatePanel/Pages/BusinessArea/Withdrallists"));
const BookedPlotList = lazy(() => import("./Projects/AssociatePanel/Pages/CustomerArea/bookedPlotLists/BookedPlotLists"));
const MyBusiness = lazy(() => import("./Projects/AssociatePanel/Pages/BusinessArea/myBusiness"));
const MyPayouts = lazy(() => import("./Projects/AssociatePanel/Pages/BusinessArea/MyPayouts"));
const TermsAndConditions = lazy(() => import("./Projects/AssociatePanel/componets/TearmAndConditions/TearmAndConditions"));
const MyPayoutDetail = lazy(() => import("./Projects/AssociatePanel/Pages/BusinessArea/MyPayoutDetails"));
const ChatBox = lazy(() => import("./Projects/AssociatePanel/Pages/SupportTicketArea/chatBox"));
const MyPayoutReport = lazy(() => import("./Projects/AssociatePanel/Pages/MyReport/MyPayoutReport/MyPayoutReport"));
const MyAnnualIncentive = lazy(() => import("./Projects/AssociatePanel/Pages/MyReport/MyAnnualIncentive/MyAnnualIncentive"));
const MyFounderClub = lazy(() => import("./Projects/AssociatePanel/Pages/MyReport/MyFounderClub/MyFounderClub"));
const MyGSTReport = lazy(() => import("./Projects/AssociatePanel/Pages/MyReport/MyGSTReport/MyGSTReport"));
const MyTDSReport = lazy(() => import("./Projects/AssociatePanel/Pages/MyReport/MyTDSReport/MyTDSReport"));
const HoldPLot = lazy(() => import("./Projects/AssociatePanel/Pages/CustomerArea/MyHoldPlotLists/HoldPLot"));
const AddAssociateByRef = lazy(() => import("./Projects/AssociatePanel/Pages/TeamArea/Associate/AssociateByRef/AddAssociateByRef"));
const WithdralReq = lazy(() => import("./Projects/AssociatePanel/Pages/BusinessArea/WithdralReq"));
const MyRank = lazy(() => import("./Projects/AssociatePanel/Pages/TeamArea/MyRank/MyRank"));

// Export wrapped
export const LazyDashboardToggle = Loadable(DashboardToggle);
export const LazyDashboardBisiness = Loadable(DashboardBisiness);
export const LazyPrivateRoute = Loadable(PrivateRoute);
export const LazyOtpVerification = Loadable(OtpVerification);
export const LazyForgetPassword = Loadable(ForgetPassword);
export const LazyChangePassword = Loadable(ChangePassword);
export const LazyMyWallets = Loadable(MyWallets);
export const LazyTeamTeeeView = Loadable(TeamTeeeView);
export const LazyProfile = Loadable(Profile);
export const LazyBussinessCustomerList = Loadable(BussinessCustomerList);
export const LazyCustomerDetails = Loadable(CustomerDetails);
export const LazyAddAssociate = Loadable(AddAssociate);
export const LazyAddCustomer = Loadable(AddCustomer);
export const LazyRequestSiteVisit = Loadable(RequestSiteVisit);
export const LazyCreateSupportTicket = Loadable(CreateSupportTicket);
export const LazyRecursiveBusiness = Loadable(RecursiveBusiness);
export const LazyFindPlot = Loadable(FindPlot);
export const LazySiteVisitList = Loadable(SiteVisitList);
export const LazySupportTicketlists = Loadable(SupportTicketlists);
export const LazyMySponsorLine = Loadable(MySponsorLine);
export const LazyTeamLevelView = Loadable(TeamLevelView);
export const LazyMyHoldPlotLists = Loadable(MyHoldPlotLists);
export const LazyWithdrallists = Loadable(Withdrallists);
export const LazyBookedPlotList = Loadable(BookedPlotList);
export const LazyMyBusiness = Loadable(MyBusiness);
export const LazyMyPayouts = Loadable(MyPayouts);
export const LazyTermsAndConditions = Loadable(TermsAndConditions);
export const LazyMyPayoutDetail = Loadable(MyPayoutDetail);
export const LazyChatBox = Loadable(ChatBox);
export const LazyMyPayoutReport = Loadable(MyPayoutReport);
export const LazyMyAnnualIncentive = Loadable(MyAnnualIncentive);
export const LazyMyFounderClub = Loadable(MyFounderClub);
export const LazyMyGSTReport = Loadable(MyGSTReport);
export const LazyMyTDSReport = Loadable(MyTDSReport);
export const LazyHoldPLot = Loadable(HoldPLot);
export const LazyAddAssociateByRef = Loadable(AddAssociateByRef);
export const LazyWithdralReq = Loadable(WithdralReq);
export const LazyMyRank = Loadable(MyRank);
