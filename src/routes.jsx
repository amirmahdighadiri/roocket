import Home from "./Pages/Home/Home.jsx";
import Error from "./Pages/Error/Error.jsx";
import Layout from "./Components/Layout/Layout.jsx";
import Auth from "./Pages/Auth/Auth.jsx";
import AboutUs from "./Pages/AboutUs/AboutUs.jsx";
import SkillsPage from "./Pages/SkillsPage/SkillsPage.jsx";
import CoursesPage from "./Pages/CoursesPage/CoursesPage.jsx";
import Certifications from "./Pages/Certifications/Certifications.jsx";
import CoursePage from "./Pages/CoursePage/CoursePage.jsx";
import PodcastPage from "./Pages/PodcastPage/PodcastPage.jsx";
import Verify from "./Pages/Auth/Verify.jsx";
import DashboardLayout from "./Pages/DashboardLayout/DashboardLayout.jsx";
import Panel from "./Components/DashboardPages/Panel/Panel.jsx";
import Courses from "./Components/DashboardPages/Courses/Courses.jsx";
import Questions from "./Components/DashboardPages/Questions/Questions.jsx";
import Subscription from "./Components/DashboardPages/Subscription/Subscription.jsx";
import Followings from "./Components/DashboardPages/Followings/Followings.jsx";
import Notifications from "./Components/DashboardPages/Notifications/Notifications.jsx";
import Certificates from "./Components/DashboardPages/Certificates/Certificates.jsx";
import Missions from "./Components/DashboardPages/Missions/Missions.jsx";
import Comments from "./Components/DashboardPages/Comments/Comments.jsx";
import UserProfile from "./Components/DashboardPages/UserInfoLayout/UserProfile/UserProfile.jsx";
import UserInfoLayout from "./Components/DashboardPages/UserInfoLayout/UserInfoLayout.jsx";
import ChangeNumber from "./Components/DashboardPages/UserInfoLayout/ChangeNumber/ChangeNumber.jsx";
import ChangePassword from "./Components/DashboardPages/UserInfoLayout/ChangePassword/ChangePassword.jsx";
import Articles from "./Pages/Articles/Articles.jsx";
import ComingSoon from "./Pages/ComingSoon/ComingSoon.jsx";
import CartPage from "./Pages/CartPage/CartPage.jsx";
import Register from "./Pages/Auth/Register.jsx";
import ContactUs from "./Pages/ContactUs/ContactUs.jsx";
import ArticlePage from "./Pages/ArticlePage/ArticlePage.jsx";

const routes = [
    {
        path: '/', element: <Layout/>, children: [
            {path: '/', element: <Home/>},
            {path: 'about-us', element: <AboutUs />},
            {path: 'skills' , element: <SkillsPage />},
            {path: 'courses-page', element: <CoursesPage/>},
            {path: 'courses-page/:id', element: <CoursePage/>},
            {path: 'certifications' , element: <Certifications/>},
            {path: 'podcasts' , element: <PodcastPage/>},
            {path: 'articles' , element: <Articles/>},
            {path: 'articles/:id' , element: <ArticlePage/>},
            {path: 'cart-page' , element: <CartPage/>},
            {path: 'contact-us', element: <ContactUs/>},
        ]
    },
    {path: '/dashboard' , element: <DashboardLayout/> ,children: [
            {path: 'panel' , element: <Panel/>},
            {path: 'courses' , element: <Courses/>},
            {path: 'questions' , element: <Questions/>},
            {path: 'subscription' , element: <Subscription/>},
            {path: 'followings' , element: <Followings/>},
            {path: 'comments' , element: <Comments/>},
            {path: 'notifications' , element: <Notifications/>},
            {path: 'missions' , element: <Missions/>},
            {path: 'certificates' , element: <Certificates/>},
            {path: 'user-profile' , element: <UserInfoLayout/> , children:[
                    {index:true , element: <UserProfile/>},
                    {path: 'change-number' , element: <ChangeNumber />},
                    {path: 'change-password' , element: <ChangePassword />}
                ]},
        ]},
    {path: '/auth' , element: <Auth/> },
    {path: '/verify' , element: <Verify/> },
    {path: '/register' , element: <Register/> },
    {path: 'coming-soon' , element: <ComingSoon/>},
    {path: '/*', element: <Error/>}
]

export default routes