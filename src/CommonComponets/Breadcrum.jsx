import React from "react";
import { Link, useLocation } from "react-router-dom";
const Breadcrumb2 = () => {
    const location = useLocation();
    const pathnames = location.pathname.split("/").filter((x) => x);

    return (
        <div className="container-fluid" style={{ marginTop: "65px" }}>
            <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                    {/* {pathnames[0] !== "dashboard" && <li className="breadcrumb-item">
                        <Link to="/Dashboard">Dashboard</Link>
                    </li>} */}
                    {pathnames.map((value, index) => {
                        const to = `/${pathnames.slice(0, index + 1).join("/")}`;
                        const isLast = index === pathnames.length - 1;
                        return isLast ? (
                            <li className="breadcrumb-item active text-capitalize" aria-current="page" key={to}>
                                {value}
                            </li>
                        ) : (
                            <li className="breadcrumb-item" key={to}>
                                <Link to={to}>{value}</Link>
                            </li>
                        );
                    })}
                </ol>
            </nav>
        </div>

    );
};



import { breadcrumbMap } from "./breadcrumbMap";

const Breadcrumbs = () => {
    const location = useLocation();
    const currentPath = location.pathname;
    const breadcrumb = breadcrumbMap[currentPath];
    if (breadcrumb?.label.toLowerCase() === "dashboard") {
        return <div className="container-fluid" style={{ marginTop: "65px" }}>
        </div>
    }
    if (!breadcrumb?.parent) {
        return <Breadcrumb2 />
    }
    return (
        <div className="container-fluid" style={{ marginTop: "65px" }}>
            <nav className="breadcrumb" >
                <ul className="breadcrumb d-flex column-gap-1">
                    {breadcrumb.parent && (
                        <li className="text-gray-500 breadcrumb-item">
                            {breadcrumb?.parent}
                        </li>
                    )}
                    <li className="font-semibold breadcrumb-item">
                        <Link to={currentPath}>{breadcrumb?.label}</Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
};

export default Breadcrumbs;
