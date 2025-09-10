import { GAME_CONFIG } from '@/lib/const';
import { GAME_PROMPTS } from '@/lib/prompts';
import { GenerateStoryRequest } from '@/lib/types';
import  { google } from '@ai-sdk/google'
import { generateText } from 'ai';
import { NextResponse, type NextRequest } from 'next/server';


export async function POST(request:NextRequest){
    try {
        const {userMessage, conversationHistory, isStart}: GenerateStoryRequest = await request.json();
        let prompt: string = GAME_PROMPTS.INITAL_STORY

        if(!isStart){
            const historyText = conversationHistory.map(
                (message) => `${message.role}: ${message.content}`
            ).join('\n');
            prompt = GAME_PROMPTS.CONTINUE_STORY(historyText, userMessage);
        
        }

        const { text } = await generateText({
            model: google('gemini-2.5-flash'),
            prompt
        })
        console.log('Generate story:', text);
        const [narrative, imagePrompt] = text.split(GAME_CONFIG.IMAGE.SEPARATOR)
        return NextResponse.json({ narrative, imagePrompt });
        
    } catch (error) {
        console.error('Error generating story:', error);
        return Response.json({ error: 'Error generating story' }, { status: 500 });    
    }
} 