import { create } from 'zustand';

const useGetUsers = create((set) => ({
  users: [],
  isLoading: false,
  getUsers: () => {
    set({ isLoading: true });

    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((response) => {
        set({ users: response });
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        set({ isLoading: false });
      });
  },
}));

export default useGetUsers;
