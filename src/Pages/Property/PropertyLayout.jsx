import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../../Component/Header/header";

const PropertyLayout = () => {
    return (
        <div>
            <Header isBlackBg={true} />
            <div className="pt-20">
                <Outlet />
            </div>
        </div>
    );
};

export default PropertyLayout;
