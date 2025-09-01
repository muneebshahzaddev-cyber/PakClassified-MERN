import { createContext } from "react";

export const latestContext=createContext({
    latestpost:null,
    setLatestpost:()=>{}
})