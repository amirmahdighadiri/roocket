import React, {useState, useEffect, useRef, useContext} from 'react';
import {Link, useLocation,useNavigate} from 'react-router-dom';
import {useDispatch, useSelector} from "react-redux";
import DynamicIcon from "../../DynamicIcon/DynamicIcon.jsx";
import CourseAccordion from "../../Components/Accordion/CourseAccordion/CourseAccordion.jsx";
import useToggle from "../../Hooks/useToggle/useToggle.jsx";
import CommentBox from "../../Components/CommentBox/CommentBox.jsx";

{/*<!-- ! -------------------- Images -------------------- ! -->*/
}
import chatImage from "../../assets/images/chat_img.png"
import laravelBanner from "../../assets/images/banner/laravel.jpg"
import banner1 from "../../assets/images/banner/banner-1.gif"
import supportImage from "../../assets/images/symbol/suportImg.png"
import {AppContext} from "../../Context/AppContext.jsx";
import useTitle from "../../Hooks/useTitle/useTitle.jsx";
import CommentEditor from "../../Components/CommentEditor/CommentEditor.jsx";
import {addUserCartToServer, getUserCartsFromServer} from "../../Redux/Store/Carts.jsx";
import CoursePageLoader from "../../Components/Loader/PageSkeleton/CoursePageLoader.jsx";
import {getCourseCommentsFromServer} from "../../Redux/Store/Comments.jsx";
import {addEnrollmentToServer, getEnrollmentsFromServer} from "../../Redux/Store/Enrollments.jsx";


function CoursePage() {
    const [tab, setTab] = useState("description")
    const commentRef = useRef(null);
    const dispatch = useDispatch();
    const {courses, courseLoading, courseHasFetched} = useSelector(state => state.courses);
    const {comments, commentsLoading, commentsError, commentsHasFetched} = useSelector(state => state.comments);
    const triggerRef = useRef(null)
    const [isSticky, setIsSticky] = useState(false);
    const [showMoreContent, toggleShowMoreContent] = useToggle();
    const location = useLocation()
    const navigate = useNavigate();
    const URLTitle = decodeURIComponent(location.pathname.split("/").pop());
    const [targetCourse, setTargetCourse] = useState({});
    const {isLogin, userInfo, isShowNotification, setIsShowNotification,setNotificationValue} = useContext(AppContext)
    const mainComments = comments.filter(comment => comment.parent_id === null)
    const [isShowEditor, toggleShowEditor] = useToggle();
    const {carts, cartsLoading, cartsError, cartsHasFetched, cartsAddLoading} = useSelector(state => state.carts);
    const {enrollments, enrollmentLoading, enrollmentError, enrollmentHasFetched , enrollmentAddLoading, enrollmentAddError} = useSelector(state => state.enrollments)
    const isInCart = carts.some(cart => cart.course_id === targetCourse?.id && cart.user_id === userInfo.sub);
    const isPurchased = enrollments.some(item => item.course_id === targetCourse?.id && item.user_id === userInfo.sub)

    useTitle(`راکت | ${URLTitle}`)

    useEffect(() => {
        if (!commentsLoading && !commentsHasFetched && targetCourse.id) {
            dispatch(getCourseCommentsFromServer(targetCourse?.id))
        }
    }, [commentsHasFetched, commentsLoading]);

    useEffect(() => {
        if (isLogin && userInfo?.sub && !enrollmentHasFetched && !enrollmentLoading) {
            dispatch(getEnrollmentsFromServer(userInfo.sub));
        }
    }, [isLogin, userInfo?.sub, enrollmentHasFetched, enrollmentLoading]);

    useEffect(() => {
        const findCourse = courses.find(courses => courses.title === URLTitle)
        setTargetCourse(findCourse)
    }, [courses, URLTitle]);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            setIsSticky(!entry.isIntersecting);
        });

        if (triggerRef.current) {
            observer.observe(triggerRef.current);
        }

        return () => {
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        if (location.state?.scrollToComments && mainComments.length > 0 && !commentsLoading && commentsHasFetched) {
            const commentsElement = commentRef.current;

            if (!commentsElement) return;

            const top =
                commentsElement.getBoundingClientRect().top + window.scrollY;

            window.scrollTo({
                top,
                behavior: "smooth",
            });
        }
    }, [targetCourse?.id, mainComments, commentsLoading, commentsHasFetched,]);


    const changeTab = (event) => {
        setTab(event.target.id)
    }

    const addCourseToCart = async (event) => {
        event.preventDefault()
        if (targetCourse.price === 0){
            dispatch(addEnrollmentToServer({
                user_id: userInfo?.sub,
                course_id: targetCourse?.id,
            }))
        }else {
            const newCartItem = {
                user_id: userInfo.sub,
                course_id: targetCourse.id,
                quantity: 1,
                added_at: new Date().toISOString().split("T")[0],
            };

            try {
                dispatch(addUserCartToServer(newCartItem)).unwrap()
                setNotificationValue({
                    title: "موفق!",
                    message: "دوره با موفقیت به سبد خرید اضافه شد!",
                    Icon: () => <DynamicIcon name="checkCircle" className="size-7 text-blue-700"/>,
                });
                setIsShowNotification(true)
            } catch (err) {
                setNotificationValue({
                    title: "خطا !",
                    message: "خطا در ارتباط با سرور. لطفاً دوباره تلاش کنید.",
                    Icon: () => <DynamicIcon name={'closeCircle'} className={'size-7 text-blue-700'}/>
                });
                setIsShowNotification(true)
            }
        }
    }

    const redirectUserHandler = (event)=>{
        event.preventDefault()
        navigate("/auth", {
            state: {
                from: location
            }
        })
    }

    return (
        courseLoading || !courseHasFetched ? <CoursePageLoader/> : <section className="container">
            {/*<!-- ! -------------------- Courses Intro -------------------- ! -->*/}
            <div className="bg-white dark:bg-dark-930 py-3 px-3 xl:px-10 sm:pt-6 sm:pb-4 rounded-lg my-10">
                {/*<!-- ! -------------------- Courses Summary -------------------- ! -->*/}
                <div className="w-full grid grid-cols-12 gap-y-10 lg:gap-x-15">
                    {/*<!-- ! -------------------- Courses Description -------------------- ! -->*/}
                    <div className="col-span-12 lg:col-span-8">
                        <h1 className="text-biscay-700 dark:text-white font-Mult-Font-Bold text-2xl lg:text-5xl mb-5 text-center lg:text-right">{targetCourse?.title?.replace(/-/g, " ")}</h1>
                        <p className="h-24 text-gray-300 dark:text-gray-920 font-Mult-Font-Medium text-base lg:text-xl/8 mb-5 text-center lg:text-right line-clamp-3">{targetCourse?.description}</p>
                        {/*<!-- ! -------------------- Courses Action Buttons -------------------- ! -->*/}
                        <div className="flex flex-col lg:flex-row gap-y-5 items-center justify-between">
                            {/*<!-- ! -------------------- Login Button -------------------- ! -->*/}
                            {!isLogin &&  <button onClick={redirectUserHandler} className="inline-flex items-center justify-center gap-x-2 bg-blue-700 border border-blue-700 text-white hover:text-blue-700 hover:bg-transparent rounded h-10 lg:h-14 px-9 transition-all">
                                <DynamicIcon name="educationIcon" className="size-5 text-inherit" />
                                <span className="font-YekanBakh-Bold">
                                     برای یادگیری وارد سایت شوید
                                </span>
                            </button>}
                            {/*<!-- ! -------------------- Free & Paid Courses Button -------------------- ! -->*/}
                            {
                                isLogin && (isPurchased ?
                                        <div className="flex items-center gap-x-3">
                                            <a href="#curriculum-content"
                                               className="inline-flex items-center justify-center gap-x-2 bg-blue-700 border border-blue-700 text-white hover:text-blue-700 hover:bg-transparent rounded h-10 lg:h-14 px-9 transition-all cursor-pointer">
                                                <span className="font-YekanBakh-Bold">مشاهده جلسات دوره</span>
                                                <DynamicIcon name="educationIcon" className="size-5 text-inherit"/>
                                            </a>
                                        </div> : isInCart ?
                                            <div className="flex items-center gap-x-3">
                                                <Link to="/cart-page"
                                                      className="inline-flex items-center justify-center gap-x-2 bg-green-600 border border-green-600 text-white hover:text-green-600 hover:bg-transparent rounded h-10 lg:h-14 px-9 transition-all cursor-pointer">
                                                    <span
                                                        className="font-YekanBakh-Bold">نهایی سازی خرید و شروع یادگیری</span>
                                                    <DynamicIcon name="educationIcon" className="size-5 text-inherit"/>
                                                </Link>
                                                <span
                                                    className="flex items-center gap-x-1 text-customOrange-700 font-YekanBakh-Bold">
                                                <span className="">رایگان برای اعضای ویژه</span>
                                                <DynamicIcon name="star" className="size-4 text-inherit mb-1"/>
                                            </span>
                                            </div> : targetCourse?.price === 0 ?
                                                <div className="flex items-center gap-x-3">
                                                    <button type="button" disabled={enrollmentAddLoading} onClick={addCourseToCart} className="relative inline-flex items-center justify-center gap-x-2 bg-blue-700 border border-blue-700 text-white hover:text-blue-700 hover:bg-transparent rounded h-10 lg:h-14 px-9 transition-all cursor-pointer">
                                                        <span className={enrollmentAddLoading ? "invisible" : "font-YekanBakh-Bold"}>
                                                            ثبت نام رایگان
                                                        </span>
                                                        <DynamicIcon name="educationIcon" className={`size-5 text-inherit ${enrollmentAddLoading ? "invisible" : ""}`}/>
                                                        {enrollmentAddLoading && (<span className="absolute size-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />)}
                                                    </button>
                                                    <a href="#curriculum-content" className="flex items-center gap-x-1 text-blue-700 hover:text-gray-900 font-YekanBakh-Bold transition-all">
                                                        <span className="">مشاهده سر فصل ها</span>
                                                        <DynamicIcon name="bookText" className="size-4 text-inherit mb-1"/>
                                                    </a>
                                                </div> :
                                                <div className="flex items-center gap-x-3">
                                                    <button type="button" disabled={cartsAddLoading} onClick={addCourseToCart} className="relative inline-flex items-center justify-center gap-x-2 bg-blue-700 border border-blue-700 text-white hover:text-blue-700 hover:bg-transparent rounded h-10 lg:h-14 px-9 transition-all cursor-pointer">
                                                        <span className={cartsAddLoading ? "invisible" : "font-YekanBakh-Bold"}>
                                                            خرید نقدی دوره (امکان دانلود)
                                                        </span>
                                                        <DynamicIcon name="educationIcon" className={`size-5 text-inherit ${cartsAddLoading ? "invisible" : ""}`}/>

                                                        {cartsAddLoading && (<span className="absolute size-5 border-2 border-white/30 border-t-white rounded-full animate-spin"/>)}
                                                    </button>
                                                    <span className="flex items-center gap-x-1 text-customOrange-700 font-YekanBakh-Bold">
                                                        <span className="">رایگان برای اعضای ویژه</span>
                                                        <DynamicIcon name="star" className="size-4 text-inherit mb-1"/>
                                                    </span>
                                                </div>
                                )
                            }

                            {/*<!-- ! -------------------- Free & Price Course Price -------------------- ! -->*/}
                            <div className="inline-flex items-center gap-x-2 text-biscay-700 dark:text-white">
                                <span
                                    className="text-5xl font-YekanBakh-Heavy">{targetCourse?.price === 0 ? 'رایگان !' : String(targetCourse?.price)?.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</span>
                                {targetCourse?.price !== 0 && <DynamicIcon name="toman" className="size-6"/>}
                            </div>
                        </div>
                    </div>
                    {/*<!-- ! -------------------- Courses Image -------------------- ! -->*/}
                    <div className="col-span-12 lg:col-span-4 ">
                        <div className=" w-full h-full rounded overflow-hidden group">
                            <img src={`/images/courses/${targetCourse?.src}.jpg`} alt={targetCourse?.title}
                                 className="w-full h-full object-cover group-hover:scale-110 transition-all"/>
                        </div>
                    </div>
                </div>
                {/*<!-- ! -------------------- Courses Meta -------------------- ! -->*/}
                <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-900/10 pt-5 mt-10">
                    {/*<!-- ! -------------------- Courses Action Btn -------------------- ! -->*/}
                    <div className="flex items-center gap-x-5 lg:gap-x-7">
                        <button type="button"
                                className="flex items-center gap-x-1 text-dark-550 dark:text-dark-200 hover:text-red-450 transition-all cursor-pointer">
                            <DynamicIcon name="heart" className="size-6 text-inherit"/>
                            <span className="">{targetCourse?.userLike?.length}</span>
                        </button>
                        <a href="#reviews-content"
                           className="flex items-center gap-x-1 text-dark-550 dark:text-dark-200 hover:text-green-700 transition-all cursor-pointer">
                            <DynamicIcon name="document" className="size-6 text-inherit"/>
                            <span className="">53</span>
                        </a>
                        <button type="button"
                                className="flex items-center gap-x-1 text-dark-550 dark:text-dark-200 hover:text-blue-700 transition-all cursor-pointer">
                            <DynamicIcon name="bell" className="size-6 text-inherit"/>
                            <span className="">23</span>
                        </button>
                    </div>
                    {/*<!-- ! -------------------- Courses Share Btn -------------------- ! -->*/}
                    <div className="flex items-center gap-x-3">
                        <span className="text-gray-300 dark:text-dark-200">اشتراک گذاری:</span>
                        <div className="flex items-center gap-x-2 lg:gap-x-3">
                            <Link to="/"
                                  className="text-dark-550 dark:text-dark-200 hover:text-blue-450 transition-all">
                                <DynamicIcon name="telegram" className="size-6 text-inherit"/>
                            </Link>
                            <Link to="/"
                                  className="text-dark-550 dark:text-dark-200 hover:text-blue-450 transition-all">
                                <DynamicIcon name="twitter" className="size-6 text-inherit"/>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            {/*<!-- ! -------------------- Courses Details -------------------- ! -->*/}
            <div className="grid grid-cols-12 gap-x-3 gap-y-5">
                {/*<!-- ! -------------------- Courses Details Right -------------------- ! -->*/}
                <div className="col-span-12 lg:col-span-9">
                    {/*<!-- ! --------------------  Sentinel Element For Detecting Sticky State -------------------- ! -->*/}
                    <div ref={triggerRef}></div>
                    {/*<!-- ! -------------------- Courses Details Tabs -------------------- ! -->*/}
                    <div className={`sticky top-4 z-20 ${isSticky ? 'bg-black/8 dark:bg-black/15 backdrop-blur-xl border-white/10 mx-2' : 'bg-white dark:bg-dark-930 mx-0'} shadow-sm py-4 rounded mb-8 transition-all`}>
                        <ul className="px-6 space-x-5 md:space-x-8">
                            <li className="inline-block">
                                <a href="#description-text" id="description" type="button" onClick={changeTab}
                                   className={`relative ${tab === "description" ? 'text-blue-700 before:opacity-100' : 'text-gray-300 hover:text-gray-700 dark:hover:text-white before:opacity-0'} font-YekanBakh-Bold cursor-pointer pr-2 transition-all before:content-[''] before:absolute before:top-0 before:bottom-0 before:-right-1 before:my-auto before:size-1 before:rounded-full before:bg-blue-700`}>توضیحات
                                </a>
                            </li>
                            <li className="hidden md:inline-block">
                                <a href="#guarantee-text" id="guarantee " type="button" onClick={changeTab}
                                   className={`relative ${tab === "guarantee " ? 'text-blue-700 before:opacity-100' : 'text-gray-300 hover:text-gray-700 dark:hover:text-white before:opacity-0'} font-YekanBakh-Bold cursor-pointer pr-2 transition-all before:content-[''] before:absolute before:top-0 before:bottom-0 before:-right-1 before:my-auto before:size-1 before:rounded-full before:bg-blue-700`}>گارانتی
                                    بازگشت وجه
                                </a>
                            </li>
                            <li className="inline-block">
                                <a href="#curriculum-content" id="curriculum" type="button" onClick={changeTab}
                                   className={`relative ${tab === "curriculum" ? 'text-blue-700 before:opacity-100' : 'text-gray-300 hover:text-gray-700 dark:hover:text-white before:opacity-0'} font-YekanBakh-Bold cursor-pointer pr-2 transition-all before:content-[''] before:absolute before:top-0 before:bottom-0 before:-right-1 before:my-auto before:size-1 before:rounded-full before:bg-blue-700`}>جلسات
                                    دوره
                                </a>
                            </li>
                            <li className="inline-block">
                                <a href="#reviews-content" id="reviews" type="button" onClick={changeTab}
                                   className={`relative ${tab === "reviews" ? 'text-blue-700 before:opacity-100' : 'text-gray-300 hover:text-gray-700 dark:hover:text-white before:opacity-0'} font-YekanBakh-Bold cursor-pointer pr-2 transition-all before:content-[''] before:absolute before:top-0 before:bottom-0 before:-right-1 before:my-auto before:size-1 before:rounded-full before:bg-blue-700`}>دیدگاه
                                    و پرسش
                                </a>
                            </li>
                        </ul>
                    </div>
                    {/*<!-- ! -------------------- Courses Description Text -------------------- ! -->*/}
                    <div id="description-text" className="bg-white dark:bg-dark-930 shadow-sm rounded px-3 md:px-10 py-9 mb-8 scroll-mt-14">
                        <span
                            className="relative text-blue-700 dark:text-white text-2xl font-YekanBakh-Heavy pr-2 before:content-[''] before:absolute before:top-0 before:bottom-0 before:-right-1 before:my-auto before:size-2 before:rounded-full dark:before:bg-white before:bg-blue-700">
                            توضیحات
                        </span>
                        <div className="relative overflow-hidden ">
                            {/*<!-- ! -------------------- Text Overlay -------------------- ! -->*/}
                            <div
                                className={`${showMoreContent ? 'opacity-0' : 'opacity-100'} absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white dark:from-dark-930 via-white/90 dark:via-dark-930/90 to-transparent pointer-events-none transition-all`}></div>
                            {/*<!-- ! -------------------- Text Content -------------------- ! -->*/}
                            <div
                                className={`${showMoreContent ? 'h-auto' : 'max-h-158'}  text-gray-700 dark:text-white mt-5 space-y-5 text-lg/9`}>
                                {targetCourse?.description_content?.map((item, index) => {
                                    switch (item.type) {
                                        case "paragraph": {
                                            return <p key={index}
                                                      className={item.style === "bold" ? 'font-Mult-Font-Bold' : 'font-Mult-Font-Medium'}>{item.content}</p>
                                        }
                                        case "heading": {
                                            return <h2 key={index}
                                                       className={'text-2xl font-Mult-Font-Bold'}>{item.content}</h2>
                                        }
                                        case "list": {
                                            return <ul key={index}
                                                       className={'font-Mult-Font-Medium *:block space-y-5'}>
                                                {item?.content?.map((text, index) => (
                                                    <li key={index}>{text}</li>
                                                ))}
                                            </ul>
                                        }
                                    }
                                })}
                            </div>
                            {/*<!-- ! -------------------- Show More Btn -------------------- ! -->*/}
                            <button onClick={toggleShowMoreContent} type="button"
                                    className="w-40 flex items-center justify-center mx-auto gap-x-2 relative bottom-0 border border-blue-700 bg-blue-700 hover:bg-transparent text-white hover:text-blue-700 font-YekanBakh-Medium cursor-pointer rounded-lg px-4 py-2 transition-all mt-3">
                                <span className="text-lg">{showMoreContent ? 'مشاهده کمتر' : 'مشاهده بیشتر'}</span>
                                {showMoreContent ? <DynamicIcon name="eyeSlash" className="size-5 text-inherit"/> :
                                    <DynamicIcon name="eye" className="size-5 text-inherit"/>}
                            </button>
                        </div>
                    </div>
                    {/*<!-- ! -------------------- Courses Support -------------------- ! -->*/}
                    <div id="guarantee-text" className="hidden md:block bg-white dark:bg-dark-930 shadow-sm rounded px-3 md:px-9 py-8 mb-8 scroll-mt-14">
                        <h2 className="relative text-blue-700 dark:text-white text-2xl font-YekanBakh-Heavy pr-2 before:content-[''] before:absolute before:top-0 before:bottom-0 before:-right-1 before:my-auto before:size-2 before:rounded-full dark:before:bg-white before:bg-blue-700">گارانتی
                            بازگشت وجه</h2>
                        <div className="flex items-center mt-6">
                            <img src={supportImage} alt="support Iamge" className="w-52 h-40 object-cover"/>
                            <div className="flex flex-col items-start">
                                <p className="text-gray-360 dark:text-gray-200 text-lg/8 mb-3 text-justify">برای آنکه به
                                    شما اطمینان دهیم، که ما از محتوای دوره‌های خود ۱۰۰ درصد مطمئن هستیم، برای این دوره
                                    گارانتی بازگشت وجه قرار داده‌ایم و این به این معنی است که اگر شما محتوای این دوره را
                                    به شکل کامل مشاهده کنید، اما نتیجه‌ای که به شما قول دادیم را دریافت نکنید ۱۰۰ درصد
                                    مبلغ پرداختی شما را برگشت خواهیم زد.</p>
                                <Link to="/"
                                      className="flex items-center justify-center gap-x-2 hover:text-blue-700 text-gray-800 dark:text-white dark:hover:text-blue-450 text-lg font-YekanBakh-Bold transition-all pt-3">
                                    <span className=""> کلیک کن و وارد شو</span>
                                    <DynamicIcon name="arrow" className="size-5 text-inherit"/>
                                </Link>
                            </div>
                        </div>
                    </div>
                    {/*<!-- ! -------------------- Courses Curriculum -------------------- ! -->*/}
                    <div id="curriculum-content" className="bg-white dark:bg-dark-930 shadow-sm rounded px-3 md:px-10 py-7 mb-8 scroll-mt-14">
                        <h2 className="relative text-blue-700 dark:text-white text-2xl font-YekanBakh-Heavy pr-2 mb-5 before:content-[''] before:absolute before:top-0 before:bottom-0 before:-right-1 before:my-auto before:size-2 before:rounded-full dark:before:bg-white before:bg-blue-700">جلسات
                            دوره</h2>
                        {/*<!-- ! -------------------- Courses Curriculum Links -------------------- ! -->*/}
                        <div className="">
                            <CourseAccordion/>
                            <CourseAccordion/>
                        </div>
                    </div>
                    {/*<!-- ! -------------------- Courses comments Wrapper -------------------- ! -->*/}
                    <div ref={commentRef} id="reviews-content" className="bg-white dark:bg-dark-930 shadow-sm rounded px-3 md:px-10 py-7 scroll-mt-14">
                        {/*<!-- ! -------------------- Title & Add Comment Buttons -------------------- ! -->*/}
                        <div className="">
                            <div className="flex items-center justify-between mb-6">
                                {/*<!-- ! -------------------- Title  -------------------- ! -->*/}
                                <h2 className="relative text-blue-700 dark:text-white text-2xl font-YekanBakh-Heavy pr-2 before:content-[''] before:absolute before:top-0 before:bottom-0 before:-right-1 before:my-auto before:size-2 before:rounded-full dark:before:bg-white before:bg-blue-700">دیدگاه
                                    و پرسش</h2>
                                {/*<!-- ! -------------------- Add Comment Buttons -------------------- ! -->*/}
                                {isLogin && <div className="flex items-center gap-x-2">
                                    <button type="button"
                                            className="h-12 px-3 border border-blue-700 dark:border-white text-blue-700 dark:text-white hover:text-white hover:bg-blue-700 rounded cursor-pointer font-Mult-Font-Bold text-sm transition-all">دنبال
                                        کردن نظرات
                                    </button>
                                    <button onClick={toggleShowEditor} type="button"
                                            className="flex items-center gap-x-2 h-12 px-3 border border-blue-700 text-white bg-blue-700 hover:text-blue-700 hover:bg-transparent rounded cursor-pointer font-Mult-Font-Bold text-sm transition-all">
                                        <span className="">افزودن دیدگاه و پرسش جدید</span>
                                        <DynamicIcon name="addCircle" className="size-6 text-inherit"/>
                                    </button>
                                </div>}
                            </div>

                            {isShowEditor &&
                                <CommentEditor toggleShowEditor={toggleShowEditor} course_id={targetCourse.id}/>}
                        </div>
                        {/*<!-- ! -------------------- sign-up wrapper -------------------- ! -->*/}
                        {!isLogin && <div
                            className="flex flex-col lg:flex-row items-center justify-between gap-y-4 px-8 py-5 bg-customOrange-550 text-white rounded-lg text-xl font-Mult-Font-Medium mb-6">
                            <div className="flex items-center gap-x-2">
                                <DynamicIcon name="profile" className="size-8 text-inherit shrink-0"/>
                                <span className="">برای ارسال دیدگاه لازم است وارد شده یا ثبت‌نام کنید</span>
                            </div>
                            <button type="button" onClick={redirectUserHandler} className="flex items-center gap-x-2 hover:text-gray-700 transition-all cursor-pointer">
                                <span className="underline  font-YekanBakh-Bold">ورود یا ثبت‌نام</span>
                                <DynamicIcon name="arrow" className="size-7 text-inherit"/>
                            </button>
                        </div>}
                        {/*<!-- ! -------------------- comments Wrapper -------------------- ! -->*/}
                        <div className="space-y-5">
                            {
                                mainComments.map(comment => (
                                    <CommentBox key={comment.id} comments={comments} {...comment}
                                                course_id={targetCourse.id}/>
                                ))
                            }
                        </div>
                    </div>
                </div>
                {/*<!-- ! -------------------- Courses Details Left -------------------- ! -->*/}
                <div className="col-span-12 lg:col-span-3">
                    {/*<!-- ! -------------------- Score Wrapper -------------------- ! -->*/}
                    <div
                        className="flex justify-between bg-white dark:bg-dark-930 py-4 px-5 shadow-sm rounded overflow-hidden mb-4">
                        {/*<!-- ! -------------------- Course Status -------------------- ! -->*/}
                        <div className="w-full h-full relative">
                            <div className="inline-block absolute -top-7 -right-12">
                                <span className="flex-center size-28 rounded-full bg-blue-700/5">
                                    <span className="flex-center size-18 rounded-full bg-blue-700/5">
                                        <span className="flex-center size-10 rounded-full bg-blue-700/5">
                                            <span
                                                className="flex-center size-2 bg-blue-700 dark:bg-white rounded-full"></span>
                                        </span>
                                    </span>
                                </span>
                            </div>
                            <span
                                className="absolute top-4.5 right-5 block text-blue-700 dark:text-white font-YekanBakh-Bold text-sm">{targetCourse?.status ? 'منتشر شده' : 'در حال برگزاری'}</span>
                        </div>
                        {/*<!-- ! -------------------- Score Star Wrapper -------------------- ! -->*/}
                        <div className="flex flex-col items-center">
                            {/*<!-- ! -------------------- Score Star Icon -------------------- ! -->*/}
                            <div className="flex items-center gap-x-1">
                                <DynamicIcon name="star" className="size-5 text-yellow-300"/>
                                <DynamicIcon name="star" className="size-5 text-yellow-300"/>
                                <DynamicIcon name="star" className="size-5 text-yellow-300"/>
                                <DynamicIcon name="star" className="size-5 text-yellow-300"/>
                                <DynamicIcon name="star" className="size-5 text-yellow-300"/>
                            </div>
                            <span className="inline-block text-gray-300 dark:text-gray-200 font-YekanBakh-Heavy mt-3">4.8 از 5 رای</span>
                        </div>
                    </div>
                    {/*<!-- ! -------------------- Course Info Cards Wrapper -------------------- ! -->*/}
                    <div className="grid grid-cols-12 gap-3 mb-4">
                        <div
                            className="col-span-4 flex flex-col items-center bg-white dark:bg-dark-930 shadow-sm rounded pt-3 pb-2">
                            <DynamicIcon name="clock" className="size-6 text-blue-700 dark:text-white mb-3"/>
                            <span className="text-gray-300 dark:text-white text-xs">مدت دوره</span>
                            <span
                                className="text-chambray-700 dark:text-gray-200 font-YekanBakh-Bold">{targetCourse?.courseTime}</span>
                        </div>
                        <div
                            className="col-span-4 flex flex-col items-center bg-white dark:bg-dark-930 shadow-sm rounded pt-3 pb-2">
                            <DynamicIcon name="layoutGrid" className="size-6 text-blue-700 dark:text-white mb-3"/>
                            <span className="text-gray-300 dark:text-white text-xs">تعداد جلسات:</span>
                            <span
                                className="text-chambray-700 dark:text-gray-200 font-YekanBakh-Bold">{targetCourse?.sessions}</span>
                        </div>
                        <div
                            className="col-span-4 flex flex-col items-center bg-white dark:bg-dark-930 shadow-sm rounded pt-3 pb-2">
                            <DynamicIcon name="verified" className="size-6 text-blue-700 dark:text-white mb-3"/>
                            <span className="text-gray-300 dark:text-white text-xs">نوع دوره:</span>
                            <span
                                className="text-chambray-700 dark:text-gray-200 font-YekanBakh-Bold">ویژه / نقدی</span>
                        </div>
                        <div
                            className="col-span-4 flex flex-col items-center bg-white dark:bg-dark-930 shadow-sm rounded pt-3 pb-2">
                            <DynamicIcon name="users" className="size-8 text-blue-700 dark:text-white mb-3"/>
                            <span className="text-gray-300 dark:text-white text-xs">شرکت‌کنندگان:</span>
                            <span
                                className="text-chambray-700 dark:text-gray-200 font-YekanBakh-Bold">{targetCourse?.participants} نفر</span>
                        </div>
                    </div>
                    {/*<!-- ! -------------------- Certificates Wrapper -------------------- ! -->*/}
                    <div className="bg-white dark:bg-dark-930 py-4 px-5 shadow-sm rounded mb-4">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="size-12 flex-center rounded-full bg-blue-700/10">
                                <DynamicIcon name="educationIcon" className="size-6 text-blue-700"/>
                            </div>
                            <div className="">
                                <span className="flex items-center gap-1 text-xs text-gray-300 dark:text-white mb-2">
                                    گواهی پایان دوره
                                    <DynamicIcon name="exclamationCircle" className="size-3.5"/>
                                </span>
                                <span className="text-chambray-700 dark:text-gray-200 text-sm font-YekanBakh-Bold">
                                    وضعیت:
                                    <span
                                        className="inline-block text-xs bg-customOrange-700 py-1 px-2 rounded font-YekanBakh-Medium mr-1">{isLogin ? 'در انتظار مشاهده کامل دوره به شکل آنلاین' : 'ابتدا وارد سایت شوید'}</span>
                                </span>
                            </div>
                        </div>
                        {/*<!-- ! -------------------- Redirect Link -------------------- ! -->*/}
                        <Link to="/certifications"
                              className="flex justify-center gap-x-2 text-blue-700 hover:text-gray-800 dark:text-white dark:hover:text-blue-450 border-t border-gray-300/10 transition-all pt-3">
                            <span className="">گواهی پایان دوره راکت چیست؟</span>
                            <DynamicIcon name="arrow" className="size-5 text-inherit"/>
                        </Link>
                    </div>
                    {/*<!-- ! -------------------- Teacher Wrapper -------------------- ! -->*/}
                    <div
                        className="flex flex-col items-center bg-white dark:bg-dark-930 py-4 px-5 shadow-sm rounded mb-4">
                        <div className="size-16 border-3 border-gray-200 rounded-full overflow-hidden mb-1">
                            <img src="/images/team-profile/hesam-mosavi.png" alt="hesam-mosavi" className=""/>
                        </div>
                        <h6 className="">
                            <Link to="/"
                                  className="flex items-center gap-1 text-chambray-700 hover:text-blue-700 dark:text-white dark:hover:text-blue-450 transition-all">
                                حسام موسوی
                                <DynamicIcon name="verified" className="size-4"/>
                            </Link>
                        </h6>
                        <span className="text-gray-300 dark:text-gray-200 text-sm">مدرس دوره</span>
                        <p className="text-gray-360 dark:text-gray-920 text-center mt-2">بیشتر از ۱۵ سال هست که در حال
                            برنامه‌نویسی و انجام پروژه های مختلف هستم و ۱۰ سالی هست که آموزش برنامه‌نویسی به علاقمندان
                            حوزه برنامه نویسی میدیم در همه این مدت الان عاشق کدزنی و چالش‌های پروژه‌های مختلفم. به تدریس
                            علاقه خاصی دارم و دوست دارم دانشی ک...</p>
                    </div>
                    {/*<!-- ! -------------------- Chat Wrapper -------------------- ! -->*/}
                    <div
                        className="flex flex-col items-center border border-primary-gray-185/60 dark:border-primary-gray-185/5 py-4 px-12 shadow-sm rounded mb-4">
                        <img src={chatImage} alt="chat Image" className=""/>
                        <h6 className="text-chambray-700 dark:text-white font-YekanBakh-Heavy text-2xl mb-2 text-center">گفتگوی‌
                            برنامه نویسان</h6>
                        <p className="text-gray-360 dark:text-gray-920  mb-4 text-center">بخشی برای حل مشکلات
                            برنامه‌نویسی و مباحث پیرامون آن</p>
                        <Link to="/"
                              className="flex items-center justify-center gap-x-2 hovertext-blue-700 text-gray-800 dark:hover:text-white dark:text-blue-450 text-sm xl:text-lg font-YekanBakh-Bold transition-all pt-3">
                            <span className=""> کلیک کن و وارد شو</span>
                            <DynamicIcon name="arrow" className="size-5 text-inherit"/>
                        </Link>
                    </div>
                    {/*<!-- ! -------------------- Banner Wrapper -------------------- ! -->*/}
                    <div className="hidden lg:block space-y-4 mb-4">
                        <div className="w-full border border-primary-gray-185 rounded-lg overflow-hidden">
                            <Link to="/" className="">
                                <img src={banner1} alt="" className="w-full h-full object-cover"/>
                            </Link>
                        </div>
                        <div className="w-full border border-primary-gray-185 rounded-lg overflow-hidden">
                            <Link to="/" className="">
                                <img src={laravelBanner} alt="" className="w-full h-full object-cover"/>
                            </Link>
                        </div>
                    </div>
                    {/*<!-- ! -------------------- More Courses Wrapper -------------------- ! -->*/}
                    <div className="bg-white dark:bg-dark-930 py-7 px-5 shadow-sm rounded">
                        <div className="flex items-start gap-x-2">
                            <div className="text-biscay-700 dark:text-white">
                                <DynamicIcon name="starDocument" className='size-5 text-inherit'/>
                            </div>
                            <div className="">
                                <span className="text-biscay-700 dark:text-white text-lg font-YekanBakh-Bold">مطالب مرتبط</span>
                                <p className="text-xs text-dark-550 dark:text-gray-920 ">شما می‌توانید مطالب مرتبط به
                                    این مطلب را اینجا مشاهده کنید</p>
                            </div>
                        </div>
                        {/*<!-- ! -------------------- Courses Link -------------------- ! -->*/}
                        <div className="mt-4 space-y-3">
                            {
                                courses.map(course => (
                                    <div key={course.id} className="bg-white dark:bg-dark-890 rounded shadow-sm p-4">
                                        <Link to={`/courses-page/${course.title}`}
                                              className="relative text-biscay-700 dark:text-white hover:text-blue-700 dark:hover:text-blue-450 font-Mult-Font-Bold transition-all">
                                            <span
                                                className="absolute -right-4 w-1 h-full bg-blue-700 dark:bg-blue-450"></span>
                                            {course.title}
                                        </Link>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
}

export default CoursePage;