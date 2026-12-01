import {atom, useAtom} from 'jotai'

const getJWTFromStorage = () => {
    // retrieve the value of the key 'jwt' from localStorage
    return localStorage.getItem('jwt') || null
}

const jwtAtom = atom(getJWTFromStorage());

export const useJWT = () => {
    const [jwt, setJwt] = useAtom(jwtAtom);

    const setJWT = (token) => {
        localStorage.setItem('jwt', token);
        setJwt(token);
    }

    const clearJWT = () => {
        localStorage.removeItem('jwt');
        setJwt(null)
    }

    return {
        jwt, setJWT, clearJWT
    }
}