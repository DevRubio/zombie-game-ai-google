import { GameMessage, GenerateStoryResponse } from "@/lib/types";
import { useEffect, useState } from "react";


export function useZomboeGame() {
    const [messages, setMessages] = useState<GameMessage[]>([]);
    const [input, setInput] = useState('')
    const [isloading, setIsLoading] = useState(false)

    useEffect(() => {
        startGame()
    }, [])
        
    const startGame = async () => {
        setIsLoading(true)

        try {
            const response = await fetch('/api/generate-story', {
            method: 'POST',
            body: JSON.stringify({ isStart: true})           
        })

        if(!response.ok){
            throw new Error('Error generating story')
        }
        const data = await response.json()
        const messageId = crypto.randomUUID()

        const newMessage: GameMessage = {
            id: messageId,
            role: 'assistant',
            content: data.narrative,
            imageLoading: true
        }
        
        setMessages([newMessage])
        generateImage(messageId, data.imagePrompt)
        } catch (error) {
            console.log('Error generating story',error)
        } finally {
            setIsLoading(false)        
        }
    }

    const generateImage = async (messageId:string, imagePrompt: string) => {
        setIsLoading(true)

         try {
            const response = await fetch('/api/generate-image', {
            method: 'POST',
            body: JSON.stringify({ imagePrompt: imagePrompt})           
        })

        if(!response.ok){
            throw new Error('Error generating image')
        }
        const imageData = await response.json()
        setMessages(prevMessages => prevMessages.map(message => {
            if(message.id === messageId){
                return {
                    ...message,
                    image: imageData.image,
                    imageLoading: false
                }
            }
            return message
        }))
        } catch (error) {
            console.log('Error generating image',error)
            setMessages(prevMessages => prevMessages.map(message => {
                if(message.id === messageId){
                    return {
                        ...message,
                        imageLoading: false
                    }
                }
                return message
            }))
        }    
    }

    const handelSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if(!input.trim() || isloading) return

        const userMessage: GameMessage = {
            id: crypto.randomUUID(),
            role: 'user',
            content: input        
        }
        setIsLoading(true)
        setMessages(prevMessages => [...prevMessages, userMessage])
        setInput('')

        try {
            const response = await fetch('/api/generate-story', {
            method: 'POST',
            body: JSON.stringify({ userMessage: input, conversationHistory: messages, isStart: false})           
        })
        if(!response.ok){
            throw new Error('Error generating story')
        }
        const data = await response.json() as GenerateStoryResponse
        const messageId = crypto.randomUUID()

        const assistentMessage: GameMessage = {
            id: messageId,
            role: 'assistant',
            content: data.narrative,
            imageLoading: true
        }
        setMessages(prevMessages => [...prevMessages, assistentMessage])
        generateImage(messageId, data.imagePrompt)

        } catch (error) {
            console.error('Error generating story:', error);
        } finally {
            setIsLoading(false)        
        }
    }   

    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setInput(e.target.value)
    }

    return {messages,input, isloading, startGame, handelSubmit, handleInputChange}
            
}