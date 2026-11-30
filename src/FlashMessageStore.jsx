import {atom, useAtom} from 'jotai';

export const flashMessageAtom = atom({
    message: "",
    type:"info"  
})

let timeoutId = null;

// create a hook function named `useFlashMessage`
// when called, it will return in an object:
// {
//    flashMessage: the value of the flashMessage atom
//    showMessage: set the message and type of the atom
//    clearMessage: remove an existing message
//}

export const useFlashMessage = () => {
    const [flashMessage, setFlashMessage] = useAtom(flashMessageAtom);

    const showMessage = (message, type="info") => {
        setFlashMessage({
            message, type
        });

        timeoutId = setTimeout(()=>{
            clearMessage();
        }, 3000)
    }

    const clearMessage = () => {

        // only keep the latest timer
        if (timeoutId) {
            clearTimeout(timeoutId);
            timeoutId=null;
        }

        setFlashMessage({
            message:"", type:"info"
        })
    }

    return {
        flashMessage, showMessage, clearMessage
    }
}