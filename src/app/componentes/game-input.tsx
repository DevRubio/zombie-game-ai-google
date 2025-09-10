import { PromptInput, PromptInputSubmit, PromptInputTextarea } from "@/components/ai-elements/prompt-input"
import { UI_MESSAGES } from "@/lib/const"

interface GameInputProps {
    input: string
    onInputChange:(e: React.ChangeEvent<HTMLTextAreaElement>)=>void
    onSubmit:(e: React.FormEvent<HTMLFormElement>)=>void
    isLoading:boolean
}
export function GameInput({input, onInputChange, onSubmit, isLoading}:GameInputProps){
    const inputTrimmed = input.trim()
    const unputIsDesabled = isLoading || inputTrimmed === ''
    return(
        <PromptInput onSubmit={onSubmit} className="relative pr-10">
            <PromptInputTextarea 
            placeholder={UI_MESSAGES.PLACEHOLDERS.INPUT} 
            value={input} 
            onChange={onInputChange} 
            disabled={isLoading}/>
            <PromptInputSubmit disabled={unputIsDesabled} className="absolute bottom-2 right-2"/>
        </PromptInput>
    )
}