import { type CHAT_PROFILE_QUERYResult } from '@/sanity.types'


function Chat({ profile }: { profile: CHAT_PROFILE_QUERYResult | null }) {
    return (
        <div>{profile?.firstName}</div>
    )
}

export default Chat