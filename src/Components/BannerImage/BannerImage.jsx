import React from 'react';
import {Link} from 'react-router-dom';

function BannerImage({img}) {
    return (
        <div className="w-full border border-primary-gray-185 rounded-lg overflow-hidden">
            <Link to="/" className="">
                <img src={img} alt={img} className="w-full h-full object-cover"/>
            </Link>
        </div>
    );
}

export default BannerImage;