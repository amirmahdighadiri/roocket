import React, {useState, useEffect, useContext} from 'react';
import DynamicIcon from "../../../DynamicIcon/DynamicIcon.jsx";
import NotfoundContent from "../../../assets/images/Error/notfound-content.svg";
import {Link} from "react-router-dom";
import Tabs from "../../Tabs/Tabs.jsx";
import {commentTabs} from "../../../data.jsx";
import {useDispatch, useSelector} from "react-redux";
import comments, {deleteCommentFromServer, getUserCommentsFromServer} from "../../../Redux/Store/Comments.jsx";
import {AppContext} from "../../../Context/AppContext.jsx";
import UserDashboardCommentBox from "../../CommentBox/UserDashboardCommentBox.jsx";
import {
    deleteArticleCommentFromServer,
    getUserArticleCommentsFromServer
} from "../../../Redux/Store/ArticleComments.jsx";
import {
    deletePodcastCommentFromServer,
    getUserPodcastCommentsFromServer
} from "../../../Redux/Store/PodcastComments.jsx";
import PaginationBtn from "../../PaginationBtn/PaginationBtn.jsx";
import UserDashboardCommentBoxSkeleton from "../../Loader/BoxSkeleton/UserDashboardCommentBoxSkeleton.jsx";


function Comments(props) {
    const dispatch = useDispatch();
    const [activeTab, setActiveTab] = useState({label: 'مقالات', key: 'articles'});
    const {userComments, userCommentsLoading, userCommentsError, userCommentsHasFetched} = useSelector(state => state.comments)
    const {userArticleComments, userArticleCommentsLoading, userArticleCommentsError, userArticleCommentsHasFetched} = useSelector(state => state.articleComments)
    const {userPodcastComments, userPodcastCommentsLoading, userPodcastCommentsError, userPodcastCommentsHasFetched} =useSelector(state => state.podcastComments)
    const {userInfo , openConfirmModal,closeConfirmModal} = useContext(AppContext)
    const displayedComments = activeTab.key === 'articles' ? userArticleComments : activeTab.key === 'courses' ? userComments : userPodcastComments;
    const [currentPage, setCurrentPage] = useState(1);
    const coursesPerPage = 4
    let pageCount= Math.ceil(displayedComments.length / coursesPerPage);
    const startIndex = (currentPage - 1) * coursesPerPage;

    useEffect(() => {
        if (!userCommentsHasFetched && !userCommentsLoading && userInfo?.sub) {
            dispatch(getUserCommentsFromServer(userInfo?.sub))
        }
    }, [userCommentsLoading, userCommentsHasFetched, userInfo?.sub]);

    useEffect(() => {
        if (userInfo?.sub && !userArticleCommentsLoading && !userArticleCommentsHasFetched){
            dispatch(getUserArticleCommentsFromServer(userInfo?.sub))
        }
    }, [userArticleCommentsLoading , userArticleCommentsHasFetched , userInfo?.sub]);

    useEffect(() => {
        if (userInfo?.sub && !userPodcastCommentsLoading && !userPodcastCommentsHasFetched){
            dispatch(getUserPodcastCommentsFromServer(userInfo?.sub))
        }
    }, [userPodcastCommentsLoading , userPodcastCommentsHasFetched , userInfo?.sub]);

    const deleteCommentHandler = (commentId) => {
        openConfirmModal({
            title: "حذف کامنت",
            message: "آیا از حذف این کامنت و پاسخ‌های آن اطمینان دارید؟",
            onConfirm: () => {
                if (activeTab.key === "articles") {
                    dispatch(deleteArticleCommentFromServer(commentId));
                } else if (activeTab.key === "podcasts") {
                    dispatch(deletePodcastCommentFromServer(commentId));
                } else {
                    dispatch(deleteCommentFromServer(commentId));
                }
                closeConfirmModal()
            }
        });
    };

    return (
        <div className="container">
            {/*<!-- ! -------------------- Tabs -------------------- ! -->*/}
            <Tabs activeTab={activeTab} tabs={commentTabs} changeTab={setActiveTab}/>
            {/*<!-- ! -------------------- Comment Page Content -------------------- ! -->*/}
            {userArticleCommentsLoading ?
                <div className="p-6 bg-white dark:bg-dark-body-100 border border-gray-100 dark:border-white/5 rounded-2xl shadow-sm mt-8 space-y-5">
                    {Array.from({length: 4}).map((_, i) => (
                        <UserDashboardCommentBoxSkeleton key={i}/>
                    ))}
                </div> :  displayedComments?.length ? (
                    <>
                        <div className="grid grid-cols-12 gap-4 my-8 p-8 rounded-xl bg-white dark:bg-dark-body-100">
                            {displayedComments?.slice(startIndex, startIndex + coursesPerPage).map(comment => (
                                <UserDashboardCommentBox key={comment.id} {...comment} commentData={comment.commentData} type={activeTab.key} onDelete={deleteCommentHandler}/>
                            ))}
                        </div>
                        <PaginationBtn pageCount={pageCount} currentPage={currentPage} setCurrentPage={setCurrentPage} />
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center mt-14">
                        <p className="text-gray-300 dark:text-gary-70 text-2xl font-YekanBakh-Bold mb-6">هنوز نظری ثبت
                            نکرده‌اید</p>
                        <img src={NotfoundContent} alt="" className="w-90 h-72" loading="lazy"/>
                        <p className="text-gray-500 dark:text-gray-360 text-sm/7 mb-5">بعد از ثبت دیدگاه، اینجا نمایش داده
                            میشه.</p>
                        <Link to="/courses-page"
                              className="flex-center h-11 px-6 border border-blue-700 bg-blue-700 text-white hover:bg-transparent hover:text-blue-700 transition-all rounded-xl font-YekanBakh-Bold">مشاهده
                            دوره‌ها</Link>
                    </div>
                )}
        </div>
    );
}

export default Comments;