import React from 'react'
import { Link } from 'react-router-dom'

const UploadfileButton = () => {
    return (
        <Link>
            <p className='badge badge-ttpl badge-ttpl-info mt-2'>
                <span className="fas fa-upload me-2"></span>Upload
            </p>
        </Link>
    )
}

export default UploadfileButton