import React from 'react';
import {Link,useNavigate} from "react-router-dom";
import DOMPurify from "dompurify";
import DynamicIcon from "../../DynamicIcon/DynamicIcon.jsx";
import {getTimeAgo} from "../../Utils/getTimeAgo/getTimeAgo.js";
import {commentTypeConfig} from "../../data.jsx"



function UserDashboardCommentBox({type = "courses",id ,text,created_at,likes , commentData , onDelete}) {
    const config = commentTypeConfig[type];
    const navigate = useNavigate();

    const redirectUserHandler = (event )=>{
        event.preventDefault()
        navigate(`/${type === "courses" ? "courses" : type === "articles" ? "articles" : "podcast"}-page/${commentData.title}`, {
            state: {
                scrollToComments: true
            }
        })
    }



    return (
        <div className="col-span-12  w-full flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-5 rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-dark-900 hover:border-blue-700/25 dark:hover:border-blue-450/30 transition-all hover:shadow-sm">
            {/*<!-- ! -------------------- Comment Description -------------------- ! -->*/}
            <div className="flex flex-col lg:flex-row lg:items-center gap-5">
                {/*<!-- ! -------------------- Content Type Icon -------------------- ! -->*/}
                <div className={`size-14 shrink-0 flex-center rounded-2xl border border-black/0.04 dark:border-white/10 ${config.badge}`}>
                    <DynamicIcon name={config.icon} className={`size-6 text-inherit`}/>
                </div>
                {/*<!-- ! -------------------- Comment Details -------------------- ! -->*/}
                <div className="font-Mult-Font-Bold">
                    <div className="flex items-center gap-x-3 mb-1.5">
                        <Link to={`/${type === "courses" ? "courses" : type === "articles" ? "articles" : "podcast"}-page/${commentData.title}`} className="text-biscay-700 dark:text-white hover:text-blue-700 dark:hover:text-blue-450 transition-all line-clamp-1">{commentData.title.replace(/-/g , " ")}</Link>
                        <span className="text-gray-360 dark:text-gray-200 text-xs font-YekanBakh-Medium shrink-0">{config.label} • {getTimeAgo(created_at)}</span>
                    </div>
                    <div className="text-biscay-700 dark:text-white/90 text-sm/9 line-clamp-2" dangerouslySetInnerHTML={{__html: DOMPurify.sanitize(text)}}/>
                </div>
            </div>
            {/*<!-- ! -------------------- Comment Actions -------------------- ! -->*/}
            <div className="flex items-center gap-x-2 shrink-0">
                <span className="h-11 flex items-center gap-x-2 px-3 text-red-450 dark:text-red-650 bg-red-700/10 dark:bg-red-700/20 rounded-xl">
                    <DynamicIcon name="heart" className="size-4 text-inherit"/>
                    <span className="">{likes}</span>
                </span>
                <button type="button" onClick={redirectUserHandler} className="flex lg:inline-flex items-center justify-center h-11 text-white bg-blue-700 px-8 rounded-xl border border-blue-700 hover:bg-transparent hover:text-blue-700 transition-all font-YekanBakh-Bold">مشاهده</button>
                <button type="button" onClick={() => onDelete(id)} aria-label="حذف دیدگاه" title="حذف دیدگاه" className="p-2.5 rounded-lg text-red-500 bg-red-500/10 transition-all cursor-pointer">
                    <DynamicIcon name="trash" className="size-5 text-inherit"/>
                </button>
            </div>
        </div>
    );
}

export default UserDashboardCommentBox;