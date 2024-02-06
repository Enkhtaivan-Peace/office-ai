import React from 'react'
import UserMessage from './UserMessage'
import OfficeAiMessage from './OfficeAiMessage'

function ChatMessages() {
    return (
        <>
            <UserMessage username={'haha'} message={''} />
            <OfficeAiMessage />
            <UserMessage username={''} message={''} />
            <OfficeAiMessage />
            <UserMessage username={''} message={''} />
            <OfficeAiMessage />
        </>
    )
}

export default ChatMessages
