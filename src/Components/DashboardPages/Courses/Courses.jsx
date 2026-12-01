import React ,{useState,useEffect,useContext} from 'react';
import DynamicIcon from "../../../DynamicIcon/DynamicIcon.jsx";
import {coursesTabs} from "../../../data.jsx";
import Tabs from "../../Tabs/Tabs.jsx";
import {Link} from "react-router-dom";
import {useSelector,useDispatch} from "react-redux";
import {getCourseProgressFromServer} from "../../../Redux/Store/CourseProgress.jsx";
import {AppContext} from "../../../Context/AppContext.jsx";
import DashboardCourseBox from "../../CoursesBox/DashboardCourseBox.jsx";
import DashboardCourseBoxSkeleton from "../../Loader/BoxSkeleton/DashboardCourseBoxSkeleton.jsx";
import PaginationBtn from "../../PaginationBtn/PaginationBtn.jsx";

function Courses(props) {
    const dispatch = useDispatch();
    const [activeTab, setActiveTab] = useState({label: 'دوره های جاری' , key: 'current-courses'});
    const {courseProgress, courseProgressLoading, courseProgressError, courseProgressHasFetched} = useSelector(state => state.courseProgress)
    const {userInfo} = useContext(AppContext)
    const displayedCourses = activeTab.key === "completed-courses"
        ? courseProgress.filter(item => item.progress_percent === 100)
        : activeTab.key === "current-courses" ||
        activeTab.key === "purchased-courses"
            ? courseProgress
            : [];
    const completedCoursesCount = courseProgress.filter(item => item.status === 'completed').length
    const inProgressCoursesCount = courseProgress.filter(item => item.status === 'in_progress').length
    const [currentPage, setCurrentPage] = useState(1);
    const coursesPerPage = 4
    let pageCount= Math.ceil(displayedCourses.length / coursesPerPage);
    const startIndex = (currentPage - 1) * coursesPerPage;

    useEffect(() => {
        if (!courseProgressLoading && !courseProgressHasFetched){
            dispatch(getCourseProgressFromServer(userInfo?.sub))
        }
    }, [courseProgressLoading , courseProgressHasFetched , userInfo?.sub]);


    return (
        <div className="container">
            {/*<!-- ! -------------------- User Courses Details -------------------- ! -->*/}
            <div className="grid grid-cols-12 gap-5 mb-8">
                <div className="col-span-12 lg:col-span-5 flex flex-col xl:flex-row items-center justify-between bg-white dark:bg-dark-body-100 px-4 py-7 rounded-lg divide-x divide-gray-210 dark:divide-gray-100">
                    <div className="flex flex-col xl:flex-row items-center gap-y-5 gap-x-4">
                        {/*<!-- ! -------------------- Icon -------------------- ! -->*/}
                        <div className="size-10 flex-center rounded-xl bg-blue-700">
                            <DynamicIcon name="calender" className="size-5" />
                        </div>
                        {/*<!-- ! -------------------- Details -------------------- ! -->*/}
                        <div className="flex flex-col items-center xl:items-start gap-y-4 xl:gap-y-1">
                            <span className="text-xs text-gary-70 dark:text-white">ویدیو های مشاهده شده</span>
                            <div className="">
                                <span className="inline-block font-YekanBakh-Medium text-gary-70 text-xs pl-3 ml-3 border-l border-gray-100">7 روز گذشته<span className="inline-block font-YekanBakh-Bold text-gray-800 dark:text-white text-lg pr-2">0 دقیقه</span></span>
                                <span className="font-YekanBakh-Medium text-gary-70 text-xs">مجموع کل<span className="inline-block font-YekanBakh-Bold text-gray-800 dark:text-white text-lg pr-2">0 دقیقه</span></span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-span-12 lg:col-span-5 flex flex-col xl:flex-row items-center justify-between bg-white dark:bg-dark-body-100 px-4 py-7 rounded-lg divide-x divide-gray-210 dark:divide-gray-100">
                    <div className="flex flex-col xl:flex-row items-center gap-y-5 gap-x-4">
                        {/*<!-- ! -------------------- Icon -------------------- ! -->*/}
                        <div className="size-10 flex-center rounded-xl bg-green-600">
                            <DynamicIcon name="courses" className="size-5.5 text-white" />
                        </div>
                        {/*<!-- ! -------------------- Details -------------------- ! -->*/}
                        <div className="flex flex-col items-center xl:items-start gap-y-4 xl:gap-y-1">
                            <span className="text-xs text-gary-70 dark:text-white">دوره های مشاهده شده</span>
                            <div className="">
                                <span className="inline-block font-YekanBakh-Medium text-gary-70 text-xs pl-3 ml-3 border-l border-gray-100">در حال یادگیری<span className="inline-block font-YekanBakh-Bold text-gray-800 dark:text-white text-lg pr-2">{inProgressCoursesCount} دوره</span></span>
                                <span className="font-YekanBakh-Medium text-gary-70 text-xs">تکمیل شده<span className="inline-block font-YekanBakh-Bold text-gray-800 dark:text-white text-lg pr-2">{completedCoursesCount} دوره</span></span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-span-12 lg:col-span-2 flex flex-col xl:flex-row items-center justify-between bg-white dark:bg-dark-body-100 px-4 py-7 rounded-lg divide-x divide-gray-210 dark:divide-gray-100">
                    <div className="flex flex-col xl:flex-row items-center gap-y-5 gap-x-4">
                        {/*<!-- ! -------------------- Icon -------------------- ! -->*/}
                        <div className="size-9 2xl:size-10 flex-center rounded-xl bg-customOrange-700">
                            <DynamicIcon name="star" className="size-5 text-white fill-none" />
                        </div>
                        {/*<!-- ! -------------------- Details -------------------- ! -->*/}
                        <div className="flex flex-col items-center xl:items-start gap-y-4 xl:gap-y-1">
                            <span className="text-xs text-gary-70">تجربه کاربری </span>
                            <span className="text-gray-800 dark:text-white text-xl font-YekanBakh-Bold">0 امتیاز</span>
                        </div>
                    </div>
                </div>
            </div>
            {/*<!-- ! -------------------- Tabs -------------------- ! -->*/}
            <Tabs activeTab={activeTab} tabs={coursesTabs} changeTab={setActiveTab}/>
            {/*<!-- ! -------------------- User Courses Content -------------------- ! -->*/}
            <div className="">
                {!courseProgressHasFetched || courseProgressLoading ?
                    <div className="grid grid-cols-12 gap-6 mt-8 mb-24">
                        {Array.from({length: 3}).map((_, i) => (
                            <div key={i} className="col-span-12 md:col-span-6 lg:col-span-3">
                                <DashboardCourseBoxSkeleton/>
                            </div>
                        ))}
                    </div> :
                    displayedCourses.length ? <>
                            <div className="grid grid-cols-12 gap-5 mb-24 mt-8">
                                {displayedCourses?.slice(startIndex, startIndex + coursesPerPage).map(item =>(
                                    <DashboardCourseBox key={item.id} {...item} />
                                ))}
                            </div>
                            <PaginationBtn pageCount={pageCount} currentPage={currentPage} setCurrentPage={setCurrentPage} />
                        </> :
                            <div className="p-8 rounded-xl bg-white dark:bg-dark-body-100 mb-24 mt-8">
                                <p className="text-biscay-700 dark:text-white font-YekanBakh-Medium">دوره‌ای در این فهرست نیست.</p>
                            </div>
                }
            </div>
        </div>
    );
}

export default Courses;