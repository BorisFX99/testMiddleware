import {TFieldType, TLoginData} from "../models/form";
import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import { login} from "../slices/Thunks/formThunks";

type TAuthState = {
    form: TLoginData;
    error: string | null;
    sending: boolean;
}

const initialState: TAuthState = {
    form: {
        email: "",
        password: ""
    },
    error: null,
    sending: false,
};

export const authFormSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setFormValue: (state, action: PayloadAction<TFieldType<TLoginData>>) => {
            state.form[action.payload.field] = action.payload.value;
        }
    },
    selectors: {
      sendingSelector: (state) => state.sending,
      sendErrorSelector: (state) => state.error,
      authSelector: (state) => state.form,
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.error = null;
                state.sending = true;
            })
            .addCase(login.rejected, (state, action) => {
                state.sending = false;
                state.error = action.error.message ?? null;
            })
            .addCase(login.fulfilled, (state) => {
                state.sending = false;
            })
    }
});

export const { setFormValue } = authFormSlice.actions;

export const {
  sendingSelector,
  sendErrorSelector,
  authSelector
} = authFormSlice.selectors;

export default authFormSlice;