import { ChatTransport, UIMessage } from "ai"
import { streamChat } from "../_components/actions"

export const chatTransport: ChatTransport<UIMessage> = {
    sendMessages: streamChat,
    reconnectToStream: async ()=> null
}