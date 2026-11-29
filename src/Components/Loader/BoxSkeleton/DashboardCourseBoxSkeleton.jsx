import React from 'react';

function DashboardCourseBoxSkeleton() {
    return (
        <div className="bg-white dark:bg-dark-body-100 rounded-xl overflow-hidden animate-pulse" aria-hidden="true">
            {/*<!-- ! -------------------- Image -------------------- ! -->*/}
            <div className="h-40 bg-gray-300/40 dark:bg-white/10"></div>
            <div className="p-5">
                {/*<!-- ! -------------------- Title -------------------- ! -->*/}
                <div className="h-5 w-3/4 rounded bg-gray-300/40 dark:bg-white/10 mb-3"></div>
                {/*<!-- ! -------------------- Teacher -------------------- ! -->*/}
                <div className="h-3.5 w-1/3 rounded bg-gray-300/40 dark:bg-white/10"></div>
                {/*<!-- ! -------------------- Progress -------------------- ! -->*/}
                <div className="mt-4">
                    <div className="flex items-center justify-between mb-2">
                        <div className="h-3 w-16 rounded bg-gray-300/40 dark:bg-white/10"></div>
                        <div className="h-3 w-8 rounded bg-gray-300/40 dark:bg-white/10"></div>
                    </div>
                    <div className="h-2 rounded-full bg-gray-300/40 dark:bg-white/10"></div>
                </div>
                {/*<!-- ! -------------------- Button -------------------- ! -->*/}
                <div className="h-11 mt-5 rounded-lg bg-gray-300/40 dark:bg-white/10"></div>
            </div>
        </div>
    );
}

export default DashboardCourseBoxSkeleton;