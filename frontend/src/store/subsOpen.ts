import {create} from 'zustand';

interface SubsState {
  open: boolean;
  setOpen: (value: boolean) => void;
}


export const useSubsOpen = create<SubsState>((set) => ({
    open :false,
    setOpen : (value: boolean) => set(() => ({ open: value})),

}))