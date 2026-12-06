import React,{useContext} from 'react';
import useToggle from "../../Hooks/useToggle/useToggle.jsx";
import {AppContext} from "../../Context/AppContext.jsx";
import {useNavigate} from "react-router-dom";
import CommentBox from "../CommentBox/CommentBox.jsx";
import CommentEditor from "./CommentEditor/CommentEditor.jsx";
import DynamicIcon from "../../DynamicIcon/DynamicIcon.jsx";

function CommentSection({targetId , comments}) {
    const navigate = useNavigate();
    const [isShowEditor, toggleShowEditor] = useToggle();
    const {isLogin} = useContext(AppContext)
    const mainComments = comments.filter(comment => comment.parent_id === null)

    const redirectUserHandler = (event)=>{
        event.preventDefault()
        navigate("/auth", {
            state: {
                from: location
            }
        })
    }

    return (
        <>
            {/*<!-- ! -------------------- Title & Add Comment Buttons -------------------- ! -->*/}
            <div className="">
                <div className="flex items-center justify-between mb-6">
                    {/*<!-- ! -------------------- Title  -------------------- ! -->*/}
                    <h2 className="relative text-blue-700 dark:text-white text-2xl font-YekanBakh-Heavy pr-2 before:content-[''] before:absolute before:top-0 before:bottom-0 before:-right-1 before:my-auto before:size-2 before:rounded-full dark:before:bg-white before:bg-blue-700">دیدگاه
                        و پرسش</h2>
                    {/*<!-- ! -------------------- Add Comment Buttons -------------------- ! -->*/}
                    {isLogin && <div className="flex items-center gap-x-2">
                        <button type="button" className="h-12 px-3 border border-blue-700 dark:border-white text-blue-700 dark:text-white hover:text-white hover:bg-blue-700 rounded cursor-pointer font-Mult-Font-Bold text-sm transition-all">دنبال
                            کردن نظرات
                        </button>
                        <button onClick={toggleShowEditor} type="button" className="flex items-center gap-x-2 h-12 px-3 border border-blue-700 text-white bg-blue-700 hover:text-blue-700 hover:bg-transparent rounded cursor-pointer font-Mult-Font-Bold text-sm transition-all">
                            <span className="">افزودن دیدگاه و پرسش جدید</span>
                            <DynamicIcon name="addCircle" className="size-6 text-inherit"/>
                        </button>
                    </div>}
                </div>
                {isShowEditor && <CommentEditor toggleShowEditor={toggleShowEditor} targetId={targetId}/>}
            </div>
            {/*<!-- ! -------------------- Sign-up wrapper -------------------- ! -->*/}
            {!isLogin && <div className="flex flex-col lg:flex-row items-center justify-between gap-y-4 px-8 py-5 bg-customOrange-550 text-white rounded-lg text-xl font-Mult-Font-Medium mb-6">
                <div className="flex items-center gap-x-2">
                    <DynamicIcon name="profile" className="size-8 text-inherit shrink-0"/>
                    <span className="">برای ارسال دیدگاه لازم است وارد شده یا ثبت‌نام کنید</span>
                </div>
                <button type="button" onClick={redirectUserHandler} className="flex items-center gap-x-2 hover:text-gray-700 transition-all cursor-pointer">
                    <span className="underline  font-YekanBakh-Bold">ورود یا ثبت‌نام</span>
                    <DynamicIcon name="arrow" className="size-7 text-inherit"/>
                </button>
            </div>}
            {/*<!-- ! -------------------- Comments -------------------- ! -->*/}
            {mainComments.length > 0 ?
                <div className="space-y-5">
                    {mainComments.map(comment => (
                        <CommentBox key={comment.id} comments={comments} {...comment} targetId={targetId}/>
                    ))}
                </div> :
                <div className="flex flex-col justify-center items-center text-gray-300 font-YekanBakh-Bold py-12 mb-10">
                    <DynamicIcon name="commentBox" className="size-14 text-inherit" />
                    <p className="text-xl mt-2">هنوز دیدگاهی ثبت‌نشده</p>
                </div>
            }
        </>
    );
}

export default CommentSection;