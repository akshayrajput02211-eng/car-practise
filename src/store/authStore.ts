import {create} from "zustand";

interface user{
    _id:string;
    name:string;
    email:string;
    role:"user" | "admin";
    walletBalance:number;
}

interface AuthState {
    user:user | null;
    token : string | null;
    setAuth :(user:user,token:string)=>void;
    logout:()=>void;
    updateWalletBalance:(newBalance:number)=>void;

}

const useAuthStore = create<AuthState>((set)=>({
    user:null,
    token:null,

    setAuth:(user,token)=>{
        if(typeof window !=="undefined"){
            localStorage.setItem("token",token);

        }
        set({user,token});
    },
    logout:()=>{
        if(typeof window !== "undefined"){
            localStorage.removeItem("token");

        }
        set({
            user:null,token:null
        });
    },
    updateWalletBalance:(newBalance)=>{
        set((state)=>({
            user:state.user ? {
                ...state.user,walletBalance:newBalance}:null,
            
        }));

    },
}));
export default useAuthStore;