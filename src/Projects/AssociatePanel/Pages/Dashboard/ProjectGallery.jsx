import React, { useCallback, useMemo } from 'react'
import TitleSection from '../../../../Shared/TitleSection/TitleSection'
import BackButton from '../../../../Shared/BackButton'
import { useLocation, useNavigate } from 'react-router-dom'
import { projects } from '../../constant/ProjectsData'
import ImageGallery from '../../componets/ImageLibrary'

const ProjectGallery = () => {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate(-1)
    }
    const createSlug = (name, id) => {
        return `/gallery/${name.toLowerCase().replace(/\s+/g, "-")}-${id}`;
    };
    const { pathname } = useLocation();

    const filterdata = useMemo(() => {
        return projects?.filter((item) => createSlug(item?.projectName, item?.id) === pathname)
    }, [pathname])
    return (
        <div className='content'>
            <div class="container-fluid">
                <div class="row g-2 mx-1">
                    <div class="col-12">
                        <div className="d-flex justify-content-between">
                            <TitleSection text={filterdata[0]?.projectName} />
                            <BackButton onClick={handleClick} />
                        </div>
                    </div>
                </div>
            </div>
            <ImageGallery images={filterdata[0]?.projectImages} />
        </div>
    )
}

export default ProjectGallery