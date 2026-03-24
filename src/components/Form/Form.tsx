import  styles  from './loginForm.module.css';
import {useRef, useLayoutEffect, FormEvent} from 'react';
import { useSelector, useDispatch } from "../../store/hooks";
import { TLoginData } from '../../models/form';
import { sendingSelector,sendErrorSelector,authFormSlice, authSelector, setFormValue } from '../../slices/authFormSlice';
import { useFormWithValidation } from './hooks/useFormWithValidation';
import { formValidators } from './hooks/utils';
import { login } from '../../slices/Thunks/formThunks';
import { Input } from './Input';

export const LoginForm = () => {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const isSending = useSelector(sendingSelector);
    const sendingError = useSelector(sendErrorSelector);
    const dispatch = useDispatch();

    useLayoutEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, []);

    const { values, handleChange, errors, isValid } =
        useFormWithValidation<TLoginData>(
      authSelector,
          setFormValue,
          formValidators
    );

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch(login(values))
        console.log(values)
    }

    return (
        <form className={styles.form} noValidate onSubmit={handleSubmit}>
            <h3 className={styles.title}>Вход</h3>
            <Input
                inputRef={inputRef}
                type='email'
                name='email'
                id='email'
                className={styles.input}
                placeholder='Email'
                value={values.email || ''}
                error={errors.email}
                onChange={handleChange}
                aria-invalid={!!errors.email}
            />
            <Input
                type='password'
                name='password'
                id='password'
                className={styles.input}
                placeholder='Пароль'
                value={values.password || ''}
                error={errors.password}
                onChange={handleChange}
                aria-invalid={!!errors.password}
            />
            <button
                className={styles.button}
                type='submit'
                disabled={isSending || !isValid}
            >
                {isSending ? "Вход..." : "Войти"}
            </button>
            {sendingError && (
                <span className={styles.send_error}>
            {`Ошибка: ${sendingError}`}
        </span>
            )}
        </form>
    );
}