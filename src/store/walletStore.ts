import {create} from "zustand";

interface WalletState{
    adCooldownRemainingMs :number;
    setAdCooldown : (ms:number)=>void;
}

const useWalletStore = create<WalletStore>((set)=>({
    adCooldownRemainingMs:0,
    setAdCooldown:(ms) =>set({
        adCooldownRemainingMs:ms
    }),
}));
export default useWalletStore;