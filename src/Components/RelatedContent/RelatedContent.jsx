import React from 'react';
import ContentItem from "../ContentItem/ContentItem.jsx";

function RelatedContent({items}) {
    return (
        <div className="mt-4 space-y-3">
            {
                items.map(item => (
                    <ContentItem key={item.id} {...item} />
                ))
            }
        </div>
    );
}

export default RelatedContent;