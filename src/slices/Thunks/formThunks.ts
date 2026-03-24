import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiLogin } from '../../store/api/formApi';
import { TLoginData } from '../../models/form';

export const login = createAsyncThunk(
    "auth/login",
    async ({email, password}: TLoginData) => {
        return apiLogin(email, password);
    }
);