export const menuItems = [
    {
        label: "dashboard",
        icon: "uil-chart-pie",
        href: "/Dashboard",
    },
    {
        label: "Customer Area",
        icon: "feather feather-users",
        isSvg: true,
        subItems: [
            { label: "My Customer(s)", icon: "uil-user-circle", link: "/customers-lists" },
            { label: "My Purchase", icon: "uil-calendar-alt", link: "/My-Purchase" },
        ],
    },
    {
        label: "Team Area",
        icon: "uil-sitemap",
        subItems: [
            { label: "My Team Tree View", icon: "uil-sitemap", link: "/team-tree-view" },
            { label: "My Sponsor Line", icon: "uil-notes", link: "/mySponsorLine" },
            { label: "New Associate", icon: "uil-comment-plus", link: "/add-new-associate" },
        ],
    },
    {
        label: "Business Area",
        icon: "uil-analytics",
        subItems: [
            { label: "My Business", icon: "uil-atom", link: "/MyBusiness" },
            { label: "My Wallet(S)", icon: "uil-wallet", link: "/my_wallets" },
            { label: "Withdrawal Request", icon: "uil-wallet", link: "/withdrawal_request" },
            { label: "Withdrawal list(S)", icon: "uil-wallet", link: "/withdrawal-list" },
            { label: "My Payouts", icon: "uil-wallet", link: "/my_payouts" },
        ],
    },
    {
        label: "Support Ticket Area",
        icon: "uil-servers",
        subItems: [
            { label: "Create Support Ticket", icon: "uil-ticket", link: '/createSupportTicket' },
            { label: "Support Ticket List", icon: "uil-ticket", link: "/SupportTicketlists" },
        ],
    },
    {
        label: "My Reports",
        icon: "uil-coins",
        subItems: [
            { label: "My Business Detail", icon: "uil-notes", link: "/business-detail" },
            { label: "My Payout Report", icon: "uil-file-question-alt", link: "/payout-report" },
            // { label: "Annual Incentive Status", icon: "uil-file-check-alt", link: "/annual-incentive" },
            { label: "My Founder Club", icon: "uil-dropbox", link: "/founder-club" },
            { label: "My GST Report", icon: "uil-moneybag", link: "/gst-report" },
            { label: "My TDS Report", icon: "uil-moneybag", link: "/tds-report" },
            { label: "My Rank", icon: "uil-comment-plus", link: "/my-rank" },
        ],
    },
    {
        label: "Promotional Tools",
        icon: "uil-chat-bubble-user",
        subItems: [
            { label: "Dholera", icon: "uil-store", link: "https://drive.google.com/drive/folders/1oZEeTAVZvw7W8cBdrP8kz2Q2asIG18Fu" },
            { label: "The River Castle", icon: "uil-store", link: "https://drive.google.com/drive/folders/1P6TABUqe0KSDaqtvNEKjjxIQRnRHWsPv" },
        ],
    },
];