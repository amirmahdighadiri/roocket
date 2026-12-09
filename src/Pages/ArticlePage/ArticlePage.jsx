import React , {useEffect,useContext} from 'react';
import DynamicIcon from "../../DynamicIcon/DynamicIcon.jsx";
import {Link, useLocation,useNavigate} from 'react-router-dom';
import {useDispatch, useSelector} from "react-redux";
import {getArticleByTitle, getArticlesFromServer} from "../../Redux/Store/Articles.jsx";
import DOMPurify from "dompurify";
import TagBox from "../../Components/Tags/TagBox/TagBox.jsx";
import CommentSection from "../../Components/CommentSection/CommentSection.jsx";
import articleComments, {getArticleCommentsFromServer} from "../../Redux/Store/ArticleComments.jsx";
import CommentBox from "../../Components/CommentBox/CommentBox.jsx";
import {getTimeAgo} from "../../Utils/getTimeAgo/getTimeAgo.js";
import savedArticles, {
    checkArticleSaved,
    getAllSavedArticlesFromServer, getArticleSavedCountFromServer, syncArticleSavedWithServer,
    toggleArticleSaved
} from "../../Redux/Store/SavedArticles.jsx";
import {AppContext} from "../../Context/AppContext.jsx";
import ContentItem from "../../Components/ContentItem/ContentItem.jsx";
import {getCoursesFromServer} from "../../Redux/Store/Courses.jsx";
import RelatedContent from "../../Components/RelatedContent/RelatedContent.jsx";
import banner1 from "../../assets/images/banner/banner-1.gif";
import BannerImage from "../../Components/BannerImage/BannerImage.jsx";
import BadgeLoader from "../../Components/Loader/BoxSkeleton/BadgeLoader.jsx";
import useToggle from "../../Hooks/useToggle/useToggle.jsx";

function ArticlePage() {
    const location = useLocation()
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const URLId = location.pathname.split("/").pop();
    const {articles, articleLoading, articleError, articleHasFetched, article, articleByTitleLoading, articleByTitleError, articleByTitleHasFetched} = useSelector(state => state.articles)
    const {articleComments, articleCommentsLoading, articleCommentsError, articleCommentsHasFetched} = useSelector(state => state.articleComments)
    const {articleIsSaved, articleIsSavedOnServer, articleIsSavedLoading, articleIsSavedError , articleSavedCount ,saveArticleLoading, activeUserId, activeArticleId} = useSelector(state => state.savedArticles)
    const {courses, courseLoading, courseHasFetched} = useSelector(state => state.courses);
    const {userInfo} = useContext(AppContext)
    const [isFocusedStudyOpen, toggleFocusedStudyOpen] = useToggle(false);

    useEffect(() => {
        if (!articleByTitleLoading){
            dispatch(getArticleByTitle(URLId))
        }
    }, [articleByTitleLoading , articleByTitleHasFetched,location]);

    useEffect(() => {
        if (!articleCommentsLoading && !articleCommentsHasFetched && article?.id){
            dispatch(getArticleCommentsFromServer(article?.id))
        }
    },[articleCommentsLoading,articleCommentsHasFetched,article?.id])

    useEffect(() => {
        if (userInfo?.sub && article?.id) {
            dispatch(checkArticleSaved({
                userId: userInfo.sub,
                articleId: article.id
            }));
        }
    }, [userInfo?.sub, article?.id]);

    useEffect(() => {
        article?.id && dispatch(getArticleSavedCountFromServer(article?.id))
    }, [article?.id]);

    useEffect(() => {
        if (!userInfo?.sub || !article?.id) return;

        if (articleIsSavedLoading) return;

        if (
            activeUserId !== userInfo.sub ||
            activeArticleId !== article.id
        ) return;

        if (articleIsSaved === articleIsSavedOnServer) return;

        if (saveArticleLoading) return;

        const timer = setTimeout(() => {
            dispatch(
                syncArticleSavedWithServer({
                    userId: userInfo.sub,
                    articleId: article.id,
                    isSaved: articleIsSaved,
                })
            );
        }, 3000);

        return () => clearTimeout(timer);

    }, [
        dispatch,
        userInfo?.sub,
        article?.id,
        articleIsSaved,
        articleIsSavedOnServer,
        articleIsSavedLoading,
        saveArticleLoading,
        activeUserId,
        activeArticleId,
    ]);

    useEffect(() => {
        if (!articleLoading && !articleHasFetched){
            dispatch(getArticlesFromServer())
        }
    }, [articleLoading , articleHasFetched])

    useEffect(() => {
        if (!courseLoading && !courseHasFetched){
            dispatch(getCoursesFromServer())
        }
    }, [courseLoading, courseHasFetched]);

    const saveArticleHandler = (event) => {
        event.preventDefault();
        if (!userInfo?.sub){
            navigate("/auth", {
                state: {
                    from: location
                }
            })
        }
        dispatch(toggleArticleSaved());
    }

    return (
        <section className="container">
            {/*<!-- ! -------------------- Wrapper -------------------- ! -->*/}
            <div className="grid grid-cols-12 gap-6 mt-14 mb-20">
                {/*<!-- ! -------------------- Overlay -------------------- ! -->*/}
                {isFocusedStudyOpen && <div onClick={toggleFocusedStudyOpen} className="fixed inset-0 bg-black/40 z-30"></div>}
                {/*<!-- ! -------------------- Right Content -------------------- ! -->*/}
                <div className={`col-span-9 ${isFocusedStudyOpen && 'absolute left-1/2 -translate-x-1/2 top-30 z-50 container px-0'}`}>
                    {/*<!-- ! -------------------- Article Content Wrapper -------------------- ! -->*/}
                    <div className="bg-white dark:bg-dark-930 p-8 shadow-sm dark:shadow-whiteShadow rounded-md mb-8">
                        {/*<!-- ! -------------------- Close Focused Study Btn -------------------- ! -->*/}
                        <button type="button" onClick={toggleFocusedStudyOpen} className={`${isFocusedStudyOpen ? 'flex' : 'hidden'} w-full justify-center cursor-pointer mb-11 text-gray-300`}>
                            <DynamicIcon name="squareExpand" className="size-10 text-inherit" />
                        </button>
                        {/*<!-- ! -------------------- Article Image -------------------- ! -->*/}
                        <div className="w-full h-113 rounded-xl overflow-hidden mb-8">
                            <img src={`/images/article/${article?.image_url}.webp`} alt={article?.title} className="size-full object-cover"/>
                        </div>
                        {/*<!-- ! -------------------- Article Action Btn -------------------- ! -->*/}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-x-4">
                                <Link to="/" className="inline-flex items-center gap-x-1 px-5 py-2 rounded-lg text-blue-700 hover:text-white bg-blue-50 hover:bg-blue-700 transition-all font-YekanBakh-Bold">
                                    <DynamicIcon name="folder" className="size-4 text-inherit"/>
                                    <span className="">هوش مصنوعی</span>
                                </Link>
                                <div className="flex items-center gap-x-2 text-gray-300 dark:text-gray-920">
                                    <div className="">
                                        <DynamicIcon name="clock" className="size-4 text-inherit"/>
                                    </div>
                                    <span className="">
                                    زمان مطالعه
                                    <span className="px-1">{article?.read_time}</span>
                                    دقیقه
                                </span>
                                </div>
                            </div>
                            <button type="button" className="inline-flex items-center gap-x-2 rounded-lg border border-gray-210 dark:border-white/10 hover:border-blue-700 dark:hover:border-blue-450 bg-white dark:bg-dark-890 text-biscay-700 hover:text-biscay-700 dark:text-white dark:hover:text-blue-450 text-sm font-YekanBakh-Medium px-4 py-2.5 cursor-pointer transition-all">
                                <DynamicIcon name="google" className="size-4" />
                                <span className="">افزودن راکت به منابع ترجیحی گوگل</span>
                            </button>
                        </div>
                        {/*<!-- ! -------------------- Article Content -------------------- ! -->*/}
                        <div className="my-5">
                            <article className="text-lg font-Mult-Font-Medium space-y-5">
                                <div className="article-content" dangerouslySetInnerHTML={{
                                    __html: DOMPurify.sanitize(article?.content || ""),
                                }}
                                />
                            </article>
                        </div>
                        {/*<!-- ! -------------------- Article Score Wrapper -------------------- ! -->*/}
                        <div className="flex items-center justify-between bg-dark-550/10 dark:bg-dark-890 rounded-lg px-5 py-3 mb-7">
                            <p className="text-base font-YekanBakh-Medium text-gray-360 dark:text-gray-920">چه امتیازی برای این مقاله میدهید؟</p>
                            <div className="flex items-center gap-x-2">
                                <div className="flex items-center gap-x-1 text-yellow-400">
                                    {Array.from({length:5}).map((_, index) => (
                                        <DynamicIcon key={`star-${index + 1}`} name="star" className="size-4 text-inherit"/>
                                    ))}
                                </div>
                                <span className="text-base font-YekanBakh-Medium text-gray-300">
                                5 از
                                <span className="px-1">2</span>
                                 رای
                            </span>
                            </div>
                        </div>
                        {/*<!-- ! -------------------- Article Tags -------------------- ! -->*/}
                        <div className="flex items-center justify-between border-t border-gray-100 dark:border-white/10 pt-10">
                            <div className="text-gray-300 dark:text-gray-920 font-YekanBakh-Medium">
                                <span className="pl-1">{getTimeAgo(article?.release_date)}</span>
                            </div>
                            <div className="flex items-center gap-x-2">
                                {article?.tags.map(tag =>(
                                    <TagBox tag={tag} key={tag} />
                                ))}
                            </div>
                        </div>
                        {/*<!-- ! -------------------- Article Action Btn -------------------- ! -->*/}
                        <div className="flex items-center justify-between mt-5">
                            {/*<!-- ! -------------------- Action Btn -------------------- ! -->*/}
                            <div className="flex items-center gap-x-3">
                                <button type="button" className="flex items-center gap-x-2 text-gray-300 dark:text-gray-920 text-xl hover:text-green-700 transition-all cursor-pointer">
                                    <DynamicIcon name="commentBox" className="size-5 text-inherit"/>
                                    <span className="">{articleComments?.length}</span>
                                </button>
                                <button type="button" className="flex items-center gap-x-2 text-gray-300 dark:text-gray-920 text-xl hover:text-red-700 transition-all cursor-pointer">
                                    <DynamicIcon name="heart" className="size-5 text-inherit"/>
                                    <span className="">{article?.likes}</span>
                                </button>
                                <button type="button" onClick={saveArticleHandler} className="flex items-center gap-x-2 text-gray-300 dark:text-gray-920 text-xl hover:text-blue-700 transition-all cursor-pointer">
                                    <DynamicIcon name="bookmark" className={`size-5 ${articleIsSaved ? 'text-blue-700 fill-blue-700' : 'text-inherit'}`}/>
                                    <span>{articleSavedCount}</span>
                                </button>
                            </div>
                            {/*<!-- ! -------------------- Social Btn -------------------- ! -->*/}
                            <div className="flex items-center gap-x-4">
                                <a href="#" className="text-gray-300 dark:text-gray-920 dark:hover:text-blue-450 hover:text-blue-700 transition-all cursor-pointer">
                                    <DynamicIcon name="telegram_2" className="size-5 text-inherit" />
                                </a>
                                <a href="#" className="text-gray-300 dark:text-gray-920 dark:hover:text-blue-450 hover:text-blue-700 transition-all cursor-pointer">
                                    <DynamicIcon name="twitter" className="size-5 text-inherit" />
                                </a>
                                <div className="inline-flex items-center gap-x-2 px-3 py-1.5 dark:bg-dark-890 border border-gray-210 dark:border-gray-210/0 text-gray-300 dark:text-gray-200 rounded-xl font-Mult-Font-Medium">
                                <span dir="ltr" className="block w-50 text-nowrap overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pt-1">
                                    https://roocket.ir/{location.pathname}
                                </span>
                                    <button type="button" className="cursor-pointer mb-1">
                                        <DynamicIcon name="documentDuplicate" className="size-4 text-inherit" />
                                    </button>

                                </div>
                            </div>
                        </div>
                    </div>
                    {/*<!-- ! -------------------- Teacher Wrapper -------------------- ! -->*/}
                    <div className={`${isFocusedStudyOpen ? 'hidden' : 'flex'} items-start justify-between bg-white dark:bg-dark-930 p-8 shadow-sm dark:shadow-whiteShadow rounded-md mb-8`}>
                        <div className="flex items-center gap-x-8">
                            <div className="">
                                <Link to="/" className="block size-16 rounded-full overflow-hidden border-3 border-blue-700">
                                    <img src={article?.teacher?.avatar_url} alt={article?.teacher?.name} className="size-full object-cover"/>
                                </Link>
                            </div>
                            <div className="">
                                <Link to="/" className="text-gray-800 hover:text-blue-700 dark:hover:text-blue-450 dark:text-white text-2xl transition-all font-YekanBakh-Bold">{article?.teacher?.name}</Link>
                                <h6 className="text-blue-350 font-YekanBakh-Medium text-sm mt-1">{article?.teacher?.title}</h6>
                                <p className="line-clamp-1 text-gray-300 dark:text-gray-920 mt-2">{article?.teacher?.description}</p>
                            </div>
                        </div>
                        <button type="button" className="h-8 px-6 border border-blue-700 dark:border-blue-450 text-blue-700 dark:text-blue-450 hover:bg-blue-700 dark:hover:bg-blue-450 transition-all hover:text-white rounded text-sm font-YekanBakh-Bold cursor-pointer">دنبال کردن</button>
                    </div>
                    {/*<!-- ! -------------------- Comments Wrapper -------------------- ! -->*/}
                    <div className={`${isFocusedStudyOpen ? 'hidden' : 'block'} bg-white dark:bg-dark-930 p-8 shadow-sm dark:shadow-whiteShadow rounded-md mb-8`}>
                        {/*<!-- ! -------------------- Comment Wrapper -------------------- ! -->*/}
                        <CommentSection targetId={article?.id} comments={articleComments}/>
                    </div>
                </div>
                {/*<!-- ! -------------------- Left Wrapper -------------------- ! -->*/}
                <div className={`${isFocusedStudyOpen ? 'hidden' : 'block'} col-span-3`}>
                    {/*<!-- ! -------------------- Read Btn -------------------- ! -->*/}
                    <button type="button" onClick={toggleFocusedStudyOpen} className="w-full flex items-center justify-center gap-x-5 text-blue-700 dark:text-blue-450 hover:text-white border border-blue-700 dark:border-blue-450 hover:bg-blue-700 dark:hover:bg-blue-450 transition-all py-4 px-8 rounded-md cursor-pointer">
                        <span className="text-xl font-YekanBakh-Bold">مطالعه با تمرکز بیشتر</span>
                        <DynamicIcon name="scan" className="size-6 text-inherit" />
                    </button>
                    {/*<!-- ! -------------------- Teacher Wrapper -------------------- ! -->*/}
                    <div className="flex flex-col bg-white dark:bg-dark-930 p-8 shadow-sm dark:shadow-whiteShadow rounded-md mb-8 mt-5">
                        <div className="flex items-start gap-x-5 mb-5">
                            {/*<!-- ! -------------------- Teacher Image -------------------- ! -->*/}
                            <div className="">
                                <Link to="/" className="block size-14 rounded-full overflow-hidden border-2 border-blue-700">
                                    <img src={article?.teacher?.avatar_url} alt={article?.teacher?.name} className="size-full object-cover"/>
                                </Link>
                            </div>
                            <div className="">
                                <Link to="/" className="text-gray-800 hover:text-blue-700 dark:hover:text-blue-450 dark:text-white text-2xl transition-all font-YekanBakh-Bold">{article?.teacher?.name}</Link>
                                <h6 className="text-blue-350 font-YekanBakh-Medium text-sm mt-1">{article?.teacher?.title}</h6>
                            </div>
                        </div>
                        <button type="button" className="h-8 px-6 border border-blue-700 dark:border-blue-450 hover:text-blue-700 dark:hover:text-blue-450 bg-blue-700 dark:bg-blue-450 hover:bg-transparent transition-all text-white rounded text-sm font-YekanBakh-Bold cursor-pointer">دنبال کردن</button>
                    </div>
                    {/*<!-- ! -------------------- Last Article Wrapper -------------------- ! -->*/}
                    <div className="bg-white dark:bg-dark-930 px-5 py-8 shadow-sm dark:shadow-whiteShadow rounded-md mb-5 mt-5">
                        {/*<!-- ! -------------------- Title -------------------- ! -->*/}
                        <div className="flex items-start gap-x-2">
                            <div className="text-biscay-700 dark:text-white mt-1">
                                <DynamicIcon name="document" className='size-4 text-inherit'/>
                            </div>
                            <div className="">
                                <span className="text-biscay-700 dark:text-white text-lg font-YekanBakh-Bold">۵ مقاله اخیر</span>
                                <p className="text-xs text-dark-550 dark:text-gray-920 ">۵ مقاله اخیر از این قسمت برای شما در دسترس استاین مطلب را اینجا مشاهده کنید</p>
                            </div>
                        </div>
                        {/*<!-- ! -------------------- Items -------------------- ! -->*/}
                        <div className="mt-4 space-y-3 mb-8">
                            {
                                [...articles].reverse().slice(0,5).map((item) => (
                                    <ContentItem key={item.id} {...item} />
                                ))
                            }
                        </div>
                        {/*<!-- ! -------------------- Button -------------------- ! -->*/}
                        <div className="flex justify-center">
                            <Link to="/articles" className="px-5 py-3 border border-blue-700 dark:border-blue-450 text-blue-700 dark:text-blue-450 hover:text-white hover:bg-blue-700 dark:hover:bg-blue-450 transition-all font-YekanBakh-Bold text-sm rounded">
                                مشاهده همه مقالات
                            </Link>
                        </div>
                    </div>
                    {/*<!-- ! -------------------- Banner Wrapper -------------------- ! -->*/}
                    <div className="hidden lg:block space-y-4 mb-4">
                        <BannerImage img={banner1}/>
                    </div>
                    {/*<!-- ! -------------------- More Courses Wrapper -------------------- ! -->*/}
                    <div className="bg-white dark:bg-dark-930 px-5 py-8 shadow-sm dark:shadow-whiteShadow rounded-md mb-8 mt-5">
                        {/*<!-- ! -------------------- Title -------------------- ! -->*/}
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
                        {/*<!-- ! -------------------- Items -------------------- ! -->*/}
                        <RelatedContent items={courses} />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ArticlePage;