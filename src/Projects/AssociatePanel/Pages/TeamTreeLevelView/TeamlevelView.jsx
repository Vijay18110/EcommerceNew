// File: components/TeamTreeView/index.jsx
import React, { useEffect, useState } from "react";
// import TreeItem from "./TreeItem";

const Key = import.meta.env.VITE_Encryption_Decryption_Key;
import ApiEncryptDecrypt from "../../../../Utils/Encryption";
import axiosInstance from "../../../../Utils/axiosInstance";
import Loader from "../../../../CommonComponets/Loader";
import { convertToINRFormat } from "../../../../Utils/INRConvert";
const TeamLevelView = () => {
    const [levelStack, setLevelStack] = useState([]);
    const [loading, setLoading] = useState(false);
    const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));

    const getAssoTeam = async (user = loggedInUser) => {
        try {
            setLoading(true);
            const data = {
                AssoId: user.AutoID,
                LoginToken: user.LoginToken,
                AppVersion: user.AppVersion,
                DeviceType: "Web",
                loggedinAssoPkID: user.AutoID,
            };
            const encryptedData = await ApiEncryptDecrypt.encryptString(Key, JSON.stringify(data));
            const result = await axiosInstance.post("/GetTeamTreeView", { Body: encryptedData });
            const decrypted = await ApiEncryptDecrypt.decryptString(Key, result.data.body);
            const obj = JSON.parse(decrypted);
            if (obj.Status === 0 && obj.Response?.LevelTeamViewData) {
                setLevelStack([[...obj.Response.LevelTeamViewData]]);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getAssoTeam();
    }, []);

    const handleExpand = async (member) => {
        try {
            setLoading(true);
            const data = {
                AssoId: member.assoAutoID,
                loggedinAssoPkID: loggedInUser.AutoID,
                DeviceType: "Web",
                AppVersion: loggedInUser.AppVersion,
                LoginToken: loggedInUser.LoginToken,
            };
            const encryptedData = await ApiEncryptDecrypt.encryptString(Key, JSON.stringify(data));
            const result = await axiosInstance.post("/GetTeamTreeView", { Body: encryptedData });
            const decrypted = await ApiEncryptDecrypt.decryptString(Key, result.data.body);
            const obj = JSON.parse(decrypted);
            if (obj.Status === 0 && obj.Response?.LevelTeamViewData) {
                setLevelStack((prev) => [...prev, obj.Response.LevelTeamViewData]);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleBack = () => {
        if (levelStack.length > 1) {
            setLevelStack((prev) => prev.slice(0, -1));
        }
    };
    return (
        <main class="main" id="top">
            <div className="content">
                <div className="container mt-4">
                    <h5 className="text-center mb-3">
                        Welcome <span className="text-success">{loggedInUser?.DisplayName}</span>
                    </h5>

                    {levelStack.length > 1 && (
                        <div className="text-center mb-4">
                            <button className="btn btn-outline-secondary" onClick={handleBack}>
                                Back One Level
                            </button>
                        </div>
                    )}

                    <div className="team-levels-view">
                        {levelStack.map((level, idx) => (
                            <div key={idx} className="team-level mb-4">
                                <h6 className="text-muted">Level {idx}</h6>
                                <div className="d-flex flex-wrap gap-3">
                                    {level.map((user, i) => (
                                        <TreeItem key={i} user={user} onExpand={handleExpand} />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {loading && <Loader />}
                </div>
            </div>
        </main>
    );
};

export default TeamLevelView;



const TreeItem = ({ user, onExpand }) => {
    return (
        <div
            className={`card p-2 ${user.TeamCount > 0 ? "border-primary" : "border-secondary"}`}
            style={{ width: "250px", cursor: user.TeamCount > 0 ? "pointer" : "default" }}
            onClick={() => user.TeamCount > 0 && onExpand(user)}
        >
            <div className="text-center">
                <img
                    src={user.Imageicon}
                    alt="avatar"
                    className="rounded-circle mb-2"
                    width={70}
                    height={70}
                />
                <h6>{user.assoName}</h6>
                <small>ID: {user.strAssociateCode}</small>
                <br />
                <small>Rank: {user.Level}</small>
            </div>
            <table className="table table-sm table-bordered mt-2">
                <thead className="table-light">
                    <tr>
                        <th>S.B</th>
                        <th>T.B</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>{convertToINRFormat(user.SelfBusiness)}</td>
                        <td>{convertToINRFormat(user.TotalBusiness - user.SelfBusiness)}</td>
                        <td>{convertToINRFormat(user.TotalBusiness)}</td>
                    </tr>
                </tbody>
            </table>
            <div className="card-footer text-muted text-center">
                Team Count: {user.TeamCount}
            </div>
        </div>
    );
};

// export default TreeItem;
