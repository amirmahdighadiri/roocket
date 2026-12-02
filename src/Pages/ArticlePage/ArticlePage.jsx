import React , {useEffect} from 'react';
import DynamicIcon from "../../DynamicIcon/DynamicIcon.jsx";
import {Link, useLocation} from 'react-router-dom';
import {useDispatch, useSelector} from "react-redux";
import {getArticleByTitle} from "../../Redux/Store/Articles.jsx";
import DOMPurify from "dompurify";

function ArticlePage() {
    const location = useLocation()
    const dispatch = useDispatch();
    const URLId = location.pathname.split("/").pop();
    const {article, articleByTitleLoading, articleByTitleError, articleByTitleHasFetched} = useSelector(state => state.articles)

    useEffect(() => {
        if (!articleByTitleLoading && !articleByTitleHasFetched){
            console.log(1)
            dispatch(getArticleByTitle(URLId))
        }
    }, [articleByTitleLoading , articleByTitleHasFetched]);

    return (
        <section className="container">
            {/*<!-- ! -------------------- Wrapper -------------------- ! -->*/}
            <div className="grid grid-cols-12 gap-6 mt-14 mb-20">
                {/*<!-- ! -------------------- Right Content -------------------- ! -->*/}
                <div className="col-span-8 bg-white dark:bg-dark-930 p-8 shadow-sm dark:shadow-whiteShadow rounded-md mb-8">
                    {/*<!-- ! -------------------- Article Image -------------------- ! -->*/}
                    <div className="h-113 rounded-xl overflow-hidden mb-8">
                        <img src={`/images/article/${article?.image_url}.webp`} alt={article?.title} className="object-cover"/>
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
                    <div className="flex items-center justify-between bg-dark-550/10 dark:bg-dark-890 rounded-lg px-5 py-3">
                        <p className="text-base font-YekanBakh-Medium text-gray-360 dark:text-gray-920">چه امتیازی برای این مقاله میدهید؟</p>
                        <div className="flex items-center gap-x-2">
                            <div className="flex items-center gap-x-1 text-yellow-400">
                                {Array.from({length:5}).map((_, index) => (
                                    <DynamicIcon name="star" className="size-4 text-inherit"/>
                                ))}
                            </div>
                            <span className="text-base font-YekanBakh-Medium text-gray-300">
                                5 از
                                <span className="px-1">2</span>
                                 رای
                            </span>
                        </div>
                    </div>
                </div>
                {/*<!-- ! -------------------- Left Wrapper -------------------- ! -->*/}
                <div className="col-span-4"></div>
            </div>
        </section>
    );
}

export default ArticlePage;