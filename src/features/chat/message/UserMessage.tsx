import Flex from 'components/ui/containers/flex/Flex'
import React from 'react'

interface IMessage {
    username: string
    message: string
}

function UserMessage(props: IMessage) {
    const { username, message } = props
    console.log(username, message)
    return <Flex>UserMessage</Flex>
}

export default UserMessage
