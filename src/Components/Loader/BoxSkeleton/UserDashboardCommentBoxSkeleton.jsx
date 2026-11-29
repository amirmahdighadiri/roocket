import React from 'react';

function UserDashboardCommentBoxSkeleton(props) {
    return (
        <div className="w-full flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-5 rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-dark-900 animate-pulse" aria-hidden="true">
            {/*<!-- ! -------------------- Comment Description -------------------- ! -->*/}
            <div className="flex flex-col lg:flex-row lg:items-center gap-5 flex-1">
                {/*<!-- ! -------------------- Content Type Icon -------------------- ! -->*/}
                <div className="size-14 shrink-0 rounded-2xl bg-gray-300/40 dark:bg-white/10"></div>
                {/*<!-- ! -------------------- Comment Details -------------------- ! -->*/}
                <div className="flex-1 space-y-3">
                    {/*<!-- ! -------------------- Title & Time -------------------- ! -->*/}
                    <div className="flex items-center gap-x-3">
                        <div className="h-5 w-40 rounded bg-gray-300/40 dark:bg-white/10"></div>
                        <div className="h-3 w-24 rounded bg-gray-300/40 dark:bg-white/10"></div>
                    </div>
                    {/*<!-- ! -------------------- Comment Text -------------------- ! -->*/}
                    <div className="space-y-2">
                        <div className="h-3 w-full rounded bg-gray-300/40 dark:bg-white/10"></div>
                        <div className="h-3 w-2/3 rounded bg-gray-300/40 dark:bg-white/10"></div>
                    </div>
                </div>
            </div>
            {/*<!-- ! -------------------- Comment Actions -------------------- ! -->*/}
            <div className="flex items-center gap-x-2 shrink-0">
                <div className="h-11 w-16 rounded-xl bg-gray-300/40 dark:bg-white/10"></div>
                <div className="h-11 w-28 rounded-xl bg-gray-300/40 dark:bg-white/10"></div>
                <div className="size-10 rounded-lg bg-gray-300/40 dark:bg-white/10"></div>
            </div>
        </div>
    );
}

export default UserDashboardCommentBoxSkeleton;