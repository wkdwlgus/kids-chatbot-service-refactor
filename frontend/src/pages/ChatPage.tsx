import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ChatWindow from "../components/ChatWindow";
import InputBox from "../components/InputBox";
import Navbar from "../components/Navbar";
import { useChatStorage } from "../hooks/useChatStorage";
import type { Message } from "../types";
import { API_BASE_URL } from "../config/api";
import Footer from "../components/Footer";

const ChatPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // localStorage에 conversation_id를 uuid로 저장
  useEffect(() => {
    const conversationId = localStorage.getItem("conversation_id");
    if (!conversationId) {
      const uuid = generateUUID();
      localStorage.setItem("conversation_id", uuid);
    }
  }, []);

  const { messages, addMessage, clearMessages } = useChatStorage();
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [typingText, setTypingText] = useState("요청 분석 중...");

  // HeroPage에서 전달된 초기 메시지 처리

  function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}


  useEffect(() => {
    const initialMessage = location.state?.initialMessage;
    if (initialMessage) {
      handleSend(initialMessage);
      // state 클리어
      navigate("/chat", { replace: true, state: {} });
    }
  }, []);

  const handlePromptClick = (prompt: string) => {
    setMessage(prompt);
  };

  const handleSend = async (userMessage: string) => {
    let statusSource: EventSource | null = null;

    const userMsg: Message = { role: "user", content: userMessage, type: "text" };
    addMessage(userMsg);
    setIsLoading(true);
    setTypingText("요청 분석 중..");

    try {
      // conversation_id 가져오기 (없으면 빈 문자열)
      const conversationId = localStorage.getItem("conversation_id") || "";

      // SSE로 진행 상태 스트리밍
      if (conversationId) {
        const url = `${API_BASE_URL}/api/chat/stream/${conversationId}`;
        statusSource = new EventSource(url);

        statusSource.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.status) {
              setTypingText(data.status);
            }
          } catch {
            // 파싱 에러는 무시
          }
        };

        statusSource.onerror = () => {
          // 에러 시 스트림 종료
          statusSource?.close();
        };
      }

      // API 호출
      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          conversation_id: conversationId,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // 서버가 반환한 conversation_id 저장 (없으면 생성된 것)
      if (data.conversation_id) {
        localStorage.setItem("conversation_id", data.conversation_id);
      }

      // 응답 타입에 따라 처리
      if (data.type === "map") {
       const mapMsg: Message = {
          role: "ai",
          type: "map",
          content: "",
          link: data.link,
          data: data.data, // 이제 여기가 무조건 배열임. 안심하고 넣으세요.
        };
        addMessage(mapMsg);

      } else {
        // 텍스트 응답
        const textMsg: Message = {
          role: "ai",
          type: "text",
          content: data.content,
        };
        addMessage(textMsg);
      }
    } catch (error) {
      console.error("API 호출 오류:", error);
      
      // 에러 메시지 표시
      const errorMsg: Message = {
        role: "ai",
        type: "text",
        content: "죄송해요, 일시적인 오류가 발생했어요. 다시 시도해주세요. 😢",
      };
      addMessage(errorMsg);
    } finally {
      if (statusSource) {
        statusSource.close();
      }
      setIsLoading(false);
    }
  };

  window.addEventListener("beforeunload", () => {
    // localStorage.removeItem("chatMessages");
    // conversation_id 삭제 후 새로 생성
    const uuid = generateUUID();
    localStorage.setItem("conversation_id", uuid);
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex justify-center px-4 pb-6 pt-4 md:pt-6">
        <div className="flex flex-col w-full max-w-6xl">
          <div className="flex-1 min-h-0 mb-4 min-w-0">
            <ChatWindow
              messages={messages}
              onPromptClick={handlePromptClick}
              isLoading={isLoading}
              typingText={typingText}
            />
          </div>

          <InputBox
            variant="chat"
            message={message}
            setMessage={setMessage}
            onSend={handleSend}
            isSending={isLoading}
          />
          <button
            onClick={() => {
              clearMessages();
            }}
            className="text-s text-gray-400 mt-2 hover:underline block mx-auto"
          >
            대화 초기화
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ChatPage;