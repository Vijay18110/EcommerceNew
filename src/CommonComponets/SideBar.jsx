

import { motion, AnimatePresence } from "framer-motion";
import DateRangeButtons from "./DateRangeButtons";
import "./SideBar.css";

const Sidebar = ({ children, setIsFilter, heading, subHeading, IsNotOverLay, minWidth }) => {
    return (
        <AnimatePresence>
            {(
                <motion.div
                    className={`${IsNotOverLay ? "overlayNot" : "overlay"}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onClick={(e) => { setIsFilter(false) }}
                >
                    <motion.div
                        className={` ${IsNotOverLay ? "sidebar-container2" : "sidebar-container"} `}
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        onClick={(e) => e.stopPropagation()}
                        style={minWidth ? { minWidth: minWidth } : {}}
                    >
                        <div className="sidebar bg-white">
                            {/* Header with close button */}
                            <div className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
                                <h2 className="sidebar-title text-dark m-0 fs-7 fw-semibold">
                                    {heading ? heading : "Select Period"}
                                </h2>
                                <button
                                    className="btn-close  text-danger"
                                    onClick={(e) => { setIsFilter(false) }}
                                ></button>
                            </div>
                            <h6>{subHeading}</h6>

                            {/* Content */}
                            {children}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Sidebar;
