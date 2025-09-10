import { GAME_CONFIG } from '@/lib/const';
import { GAME_PROMPTS } from '@/lib/prompts';
import { GenerateImageRequest } from '@/lib/types';
import  { google } from '@ai-sdk/google'
import { generateText } from 'ai';
import { NextResponse, type NextRequest } from 'next/server';


export async function POST(request:NextRequest){
    try {
        const {imagePromt}: GenerateImageRequest = await request.json();
        
        const prompt = GAME_PROMPTS.GENERATE_IMAGE(imagePromt);

        const { files } = await generateText({
            model: google('gemini-2.5-flash-image-preview'),
            prompt,
            providerOptions:{
                google:{
                    responseModalities: ['IMAGE']
                }
            }
        })

        console.log('Generate images: ',files)
        
        return NextResponse.json({ image: files[0] || null});
        
    } catch (error) {
        console.error('Error generating story:', error);
        return Response.json({ error: 'Error generating story' }, { status: 500 });    
    }
} 