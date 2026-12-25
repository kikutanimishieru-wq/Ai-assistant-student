"use client";

import { generateAssistantImage } from "../actions";
import { usePathname } from "next/navigation";
import { createContext, PropsWithChildren, useContext, useState } from "react";
import {useChat} from "@ai-sdk/openai"
import { chatTransport } from "@/app/lib/server-chat-transport";
import { get } from "http";

    
const WorkspaceContext = createContext<Workspace | null>(null);

export const useWorkspaceContext = () => {
  const context = useContext(WorkspaceContext);

  if (!context) {
    throw new Error("useWorkspaceContext must be used inside WorkspaceProvider");
  }
  return context;
};

export const WorkspaceProvider = ({ children }: PropsWithChildren) => {
  const isImagePage = usePathname() === "/generate-image";
  const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false);
  const [image, setImage] = useState<GenerateImage | null>(null);
  const { messages, sendMessage, status } = useChat({ transport: chatTransport })

    

  const isChatbusy = status === "submitted" || status === "streaming"
  const pending = isImagePage ? isGeneratingImage : isChatbusy
  

  const turns= getChatTurns(messages)

  const send = async (prompt: string) => {
    try {
      if (isImagePage) {
        setIsGeneratingImage(true);
        const generatedImage = await generateAssistantImage(prompt);
        setIsGeneratingImage(false);
        setImage(generatedImage);
        return true;
      } else {
        await sendMessage({text: prompt})
        console.log("chat");
        return true;
      }
    } catch {
      return false;
    }
  };

  return (
    <WorkspaceContext.Provider
      value={{
        error: "",
        image,
        turns:[],
        pending,
        send,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};
function getChatTurns(messages: any) {
  throw new Error("Function not implemented.");
}

