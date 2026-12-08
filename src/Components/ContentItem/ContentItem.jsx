import React from 'react';
import DynamicIcon from "../../DynamicIcon/DynamicIcon.jsx";
import {Link} from "react-router-dom";

function ContentItem({title , teacher , read_time , title_en}) {
    return (
        <div className="bg-white dark:bg-dark-890 rounded shadow-sm p-4">
            <Link to={`/${teacher ? 'articles' : 'courses-page'}/${teacher ? title_en : title}`} className="relative text-biscay-700 dark:text-white hover:text-blue-700 dark:hover:text-blue-450 font-Mult-Font-Bold transition-all">
                <span className="absolute -right-4 w-1 h-full bg-blue-700 dark:bg-blue-450"></span>
                <span className="">{title.replace(/-/g , ' ')}</span>
            </Link>
            {read_time && teacher &&
                <div className="flex items-center justify-end gap-x-3 text-gray-300 font-YekanBakh-Medium text-xs mt-2">
                    <div className="flex items-center gap-x-1 border-l border-gray-100 pl-3">
                        <DynamicIcon name="user" className='size-2.5 text-inherit'/>
                        <span className="">{teacher.name}</span>
                    </div>
                    <div className="">
                        <span className="">
                            زمان مطالعه:
                            <span className="px-1">
                                {read_time}
                            </span>
                            دقیقه
                        </span>
                    </div>
                </div>}
        </div>
    );
}

export default ContentItem;