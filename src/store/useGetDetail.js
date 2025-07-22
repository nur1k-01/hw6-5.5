import { create } from 'zustand';

const useGetDetail = create((set) => ({
  detail: [],
  isLoading: false,
  getDetail: (id) => {
    set({ isLoading: true });

    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((response) => {
        set({ detail: response });
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        set({ isLoading: false });
      });
  },
}));

export default useGetDetail;
