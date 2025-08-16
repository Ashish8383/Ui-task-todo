import { create } from 'zustand'

interface State {
  initialState: {
    useremail:string;
  
  };
  setUseremail: (value: string) => void;

}

const useStore = create<State>((set) => ({
  initialState: {
    useremail: ''
  },
  setUseremail: (value) =>
    set((state) => ({
      initialState: { ...state.initialState,useremail: value },
    }))
}));

export default useStore;
