import { Message, MessageContent } from '@/components/ai-elements/message';
import { Loader } from '@/components/ai-elements/loader';

export function GameLoader() {
    return (
        <Message from="user">
            <MessageContent>
                <div className='flex items-center gap-2'>
                <Loader />
                Cargando historia...
                </div>
            </MessageContent>
        </Message>
    )

}