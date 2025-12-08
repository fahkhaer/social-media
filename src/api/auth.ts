import axios, { AxiosError } from 'axios';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { baseUrl } from '../app/config';
import { useAppDispatch } from '../redux/store';
import { User } from '../types/login';
import { setToken, setUser } from '../redux/slices/authSlice';
import { RegisterPayload, RegisterResponse } from '../types/auth';

// ------------------- LOGIN -------------------
export function useLogin() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: async (payload: { email: string; password: string }) => {
      const res = await axios.post(`${baseUrl}/api/auth/login`, payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      return res.data.data as { token: string; user: User };
    },

    onSuccess: (data) => {
      dispatch(setToken(data.token));
      dispatch(setUser(data.user));
    },
  });
}

// ------------------- REGISTER -------------------
export function useRegister() {
  return useMutation<RegisterResponse, unknown, RegisterPayload>({
    mutationFn: async (payload) => {
      const res = await axios.post(`${baseUrl}/api/auth/register`, payload);
      return res.data.data;
    },
  });
}
