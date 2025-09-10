import { Message, MessageContent } from "@/components/ai-elements/message";
import { type GameMessage as GameMessageType } from "@/lib/types";
import { Image } from "@/components/ai-elements/image";
import { Response } from "@/components/ai-elements/response";
import { Loader } from "@/components/ai-elements/loader";
import { UI_MESSAGES } from "@/lib/const";

export function GameMessage({ message }: { message: GameMessageType }) {
    const { role, content, image, imageLoading } = message;
    return (
        <Message from={role}>
            <MessageContent>
                {
                    role ==='assistant' && (
                        <picture className="w-full mx-w-2xl aspect-video overflow-hidden rounded-md">
                    {
                        imageLoading && (
                            <div className="w-full h-full flex items-center justify-center bg-gray-200">
                            <div className="flex mb-4 space-x-2">
                                <Loader />
                                <span>{UI_MESSAGES.LOADING.IMAGE}</span>
                            </div>
                            </div>
                        )
                    }

                    {image && (

                        <Image
                            base64={image.base64Data}
                            mediaType={image.mediaType}
                            uint8Array={new Uint8Array()}
                            alt="zombie apocalypse pixel art image"
                            className="w-full h-full object-cover object-center"
                        />
                    )}
                    {!image && !imageLoading && (
                        <div className="w-full h-full flex items-center justify-center bg-gray-200">
                            <span>{UI_MESSAGES.ERROR.IMAGE_GENERATION}</span>
                        </div>
                    )}

                </picture>
                    )
                }
                <Response>
                    {content}
                </Response>
            </MessageContent>
        </Message>

    )
}