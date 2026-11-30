import { useFlashMessage } from "./FlashMessageStore";

export default function FlashMessage() {

    const {flashMessage} = useFlashMessage();

    return flashMessage.message && <div className={`flash-alert p-2 alert alert-${flashMessage.type}`}>
        {flashMessage.message}
    </div>

    // return flashMessage.message ? <div className={`p-2 alert alert-${flashMessage.type}`}>
    //      {flashMessage.message}
    //  </div> : null;
}