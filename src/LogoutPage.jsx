import { useEffect } from "react";
import { useJWT } from "./userStore";
import { useLocation } from "wouter";
import { useFlashMessage } from "./FlashMessageStore";

export default function LogoutPage() {
    const { clearJWT, jwt } = useJWT();
    const [, setLocation] = useLocation();
    const {showMessage} = useFlashMessage();

    useEffect(() => {
        if (jwt) {
            clearJWT();
        }

        setTimeout(()=>{
            showMessage("Logout successfully", "success");
            setLocation("/");
        }, 1000)
    }, [])

    return <div className="container">
        Logging out
    </div>
}