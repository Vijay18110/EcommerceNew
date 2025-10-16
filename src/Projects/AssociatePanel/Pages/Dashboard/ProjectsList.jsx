import { projectsList } from '../../constant/ProjectsData'
import { Link } from 'react-router-dom'
import { PhotoProvider, PhotoView } from 'react-photo-view'
import useWindowWidth from '../../../../Hooks/useWindow.js'
import { useEffect, useState } from 'react'
import useApiRequest from '../../../../Hooks/apiReq.js'
import SpinnerLoader from '../../../../CommonComponets/SpinnerLoader.jsx'
import { useSelector } from 'react-redux'
const Projects = () => {
    const width = useWindowWidth()
    const [projectlist, setProject] = useState([]);
    const { error, loading, recallRequest, response, sendApiRequest } = useApiRequest();
    const getProjectList = () => {
        const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
        const payload = {
            "AutoId": loggedInUser?.AutoID,
            "DeviceType": "Web",
            "AppVersion": loggedInUser?.AppVersion,
            "LoginToken": loggedInUser?.LoginToken
        }
        sendApiRequest("POST", "/GetProjectList", payload, {
            onSuccess: (res) => {
                setProject(res?.Response?.ProjectListData)
            }
        })
    }
    const appType = useSelector((state) => state?.uiReducers?.appType);
    useEffect(() => {
        if (appType === "Business")
            getProjectList();
    }, [appType])
    return (
        <div className='col-12 col-xl-6 col-xxl-6'>
            <div className='card border h-100 w-100 overflow-hidden'>
                {loading && <SpinnerLoader />}
                <div className='card-body p-2'>
                    <div class="card-title mb-1">
                        <h4 class="text-body-emphasis text-color">Project</h4>
                    </div>
                    <ul className='goal-icon2'>
                        {projectlist.map((project, idx) => <li key={idx} className={width > 780 ? `` : ` w-50`}>
                            <Link href="#" className=''>
                                <PhotoProvider>
                                    <PhotoView src={project?.Logo}>
                                        <img
                                            src={project?.Logo}
                                            className="card-img-top  img-fluid gallery-img rounded"
                                            loading="lazy"
                                            style={{
                                                cursor: "pointer",
                                                height: "220px",
                                                width: "100%",
                                                objectFit: "cover",
                                                transition: "transform 0.3s ease",
                                                backgroundColor: "#fff"
                                            }}
                                            title="Click To View"
                                        />
                                    </PhotoView>
                                </PhotoProvider>
                                <strong className='text-start text-color fw-bolder'>{project?.Title} </strong>
                            </Link>
                        </li>)
                        }

                    </ul>
                </div>
            </div >
        </div >
    )
}

export default Projects