# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


  <!-- <script type="module" src="/src/assets/vendors/popper.min.js"></script> -->
  <!-- <script type="module" src="/src/assets/js/bootstrap.min.js"></script> -->
  <!-- <script type="module" src="/src/assets/js/config.js"></script> -->
  <!-- <script type="module" src="/src/assets/vendors/feather.min.js"></script> -->
  <!-- <script type="module" src="/src/assets/vendors/lodash.min.js"></script> -->
  <!-- <script type="module" src="/src/assets/vendors/all.min.js"></script> -->
  <!-- <script type="module" src="/src/assets/js/apexcharts.min.js"></script> -->
  <!-- <script type="module" src="/src/assets/vendors/dayjs.min.js"></script> -->
  <!-- <script type="module" src="/src/assets/js/flatpickr.min.js"></script> -->
  <!-- <script type="module" src="/src/assets/vendors/echarts.min.js"></script> -->
  <!-- <script type="module" src="/src/assets/js/ecommerce-dashboard.js"></script> -->
  <!-- <script>
    var options = {
      chart: {
        height: 250,
        type: "radialBar",
      },
      series: [67],
      colors: ["#28a745"],
      plotOptions: {
        radialBar: {
          hollow: {
            size: "60%",
          },
          track: {
            background: "#e7e7e7",
          },
          dataLabels: {
            name: {
              show: true,
              offsetY: 10,
              fontSize: "16px",
              color: "#000",
              formatter: () => "Completion",
            },
            value: {
              fontSize: "22px",
              show: true,
              formatter: function (val) {
                return val + "%";
              },
            },
          },
        },
      },
      labels: ["Completion"],
    };

    var chart = new ApexCharts(document.querySelector("#chart"), options);
    chart.render();
  </script> -->
  <!-- <script>
      var phoenixIsRTL = window.config.config.phoenixIsRTL;
      if (phoenixIsRTL) {
        var linkDefault = document.getElementById("style-default");
        var userLinkDefault = document.getElementById("user-style-default");
        linkDefault.setAttribute("disabled", true);
        userLinkDefault.setAttribute("disabled", true);
        document.querySelector("html").setAttribute("dir", "rtl");
      } else {
        var linkRTL = document.getElementById("style-rtl");
        var userLinkRTL = document.getElementById("user-style-rtl");
        linkRTL.setAttribute("disabled", true);
        userLinkRTL.setAttribute("disabled", true);
      }
    </script>
    <script type="module" src="/src/main.jsx"></script> -->


    <!-- // import MyWallets from "./Projects/AssociatePanel/Pages/MyWallets/MyWallets";
// import TeamTeeeView from './Projects/AssociatePanel/Pages/TeamTreeView/TeamTreeView';
// import Profile from './Projects/AssociatePanel/Pages/Profile/Profile';
// import BussinessCustomerList from './Projects/AssociatePanel/Pages/CustomerArea/BussinessCustomerList/BussinessCustomerList';
// import CustomerDetails from './Projects/AssociatePanel/Pages/CustomerArea/BussinessCustomerDetails/BussinessCustomerDetails';
// import AddAssociate from './Projects/AssociatePanel/Pages/TeamArea/Associate/AddAssociate';
// import AddCustomer from './Projects/AssociatePanel/Pages/CustomerArea/AddCustomer/AddCustomer';
// import RequestSiteVisit from './Projects/AssociatePanel/Pages/SiteVisitArea/RequestSiteVisit/RequestSiteVisit';
// import CreateSupportTicket from './Projects/AssociatePanel/Pages/SupportTicketArea/CreateSupportTicket';
// import RecursiveBusiness from './Projects/AssociatePanel/Pages/MyReport/MyBusiness/MyBussinessRecussive';
// import FindPlot from './Projects/AssociatePanel/Pages/CustomerArea/FindPlot/FindPlot';
// import SiteVisitList from './Projects/AssociatePanel/Pages/SiteVisitArea/SiteVisitList/SiteVisitList';
// import SupportTicketlists from './Projects/AssociatePanel/Pages/SupportTicketArea/SupportTicketList/SupportTicketlists';
// import MySponsorLine from './Projects/AssociatePanel/Pages/TeamArea/MySponsorLine/MySponsorLine';
// import TeamLevelView from './Projects/AssociatePanel/Pages/TeamTreeLevelView/TeamlevelView';
// import MyHoldPlotLists from './Projects/AssociatePanel/Pages/CustomerArea/MyHoldPlotLists/MyHoldPlotLists';
// import Withdrallists from './Projects/AssociatePanel/Pages/BusinessArea/Withdrallists';
// import BookedPlotList from './Projects/AssociatePanel/Pages/CustomerArea/bookedPlotLists/BookedPlotLists';
// import MyBusiness from './Projects/AssociatePanel/Pages/BusinessArea/myBusiness';
// import MyPayouts from './Projects/AssociatePanel/Pages/BusinessArea/MyPayouts';
// import TermsAndConditions from './Projects/AssociatePanel/componets/TearmAndConditions/TearmAndConditions';
// import MyPayoutDetail from './Projects/AssociatePanel/Pages/BusinessArea/MyPayoutDetails';
// import ChatBox from './Projects/AssociatePanel/Pages/SupportTicketArea/chatBox';
// import MyPayoutReport from './Projects/AssociatePanel/Pages/MyReport/MyPayoutReport/MyPayoutReport';
// import MyAnnualIncentive from './Projects/AssociatePanel/Pages/MyReport/MyAnnualIncentive/MyAnnualIncentive';
// import MyFounderClub from './Projects/AssociatePanel/Pages/MyReport/MyFounderClub/MyFounderClub';
// import MyGSTReport from './Projects/AssociatePanel/Pages/MyReport/MyGSTReport/MyGSTReport';
// import MyTDSReport from './Projects/AssociatePanel/Pages/MyReport/MyTDSReport/MyTDSReport';
// import HoldPLot from './Projects/AssociatePanel/Pages/CustomerArea/MyHoldPlotLists/HoldPLot';
// import AddAssociateByRef from './Projects/AssociatePanel/Pages/TeamArea/Associate/AssociateByRef/AddAssociateByRef';
// import WithdralReq from './Projects/AssociatePanel/Pages/BusinessArea/WithdralReq';
// import MyRank from './Projects/AssociatePanel/Pages/TeamArea/MyRank/MyRank';
// import ChatBoxOrg from './Projects/OrgEcommerce/Pages/SupportTicketArea/chatBox.jsx';
// import ProjectGallery from './Projects/AssociatePanel/Pages/Dashboard/ProjectGallery.jsx';? -->