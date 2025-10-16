import React from "react";
import "./Tooltip.css";

const Tooltip2 = ({ text, tooltip }) => {
    return (
        <div className="tooltip-wrapper">
            {text}
            <span className="tooltip-text">{tooltip}</span>
        </div>
    );
};

export default Tooltip2;
