'use client'
import { useZomboeGame } from "./hooks/use-zombie-game";
import { GameLoader } from "./componentes/game-loader";
import { GameMessage } from "./componentes/game-message";
import { GameInput } from "./componentes/game-input";
import { Conversation, ConversationContent, ConversationScrollButton } from "@/components/ai-elements/conversation";

export default function Home() {
  const { messages, input, isloading, startGame, handelSubmit, handleInputChange } = useZomboeGame();

  return (
    <div className="font-sans h-screen mx-auto ovverflow-hidden">
      <div className="flex flex-col h-full">
      <Conversation>
        <ConversationContent className="max-w-xl mx-auto">
          {
            messages.map(message =>(
              <GameMessage key={message.id} message={message}/>
            ))
          }{ isloading && <GameLoader />}
        </ConversationContent>
        <ConversationScrollButton/>
      </Conversation>
      <div className="max-w-4xl w-full mx-auto pb-4">
      <GameInput
        input={input}
        onInputChange={handleInputChange}
        onSubmit={handelSubmit}
        isLoading={isloading}
      />
      </div>
      </div>
    </div>
  );
}
