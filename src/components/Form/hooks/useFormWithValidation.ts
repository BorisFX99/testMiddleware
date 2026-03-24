import React from 'react'
import { RootState } from "../../../store/store";
import { ActionCreatorWithPayload } from "@reduxjs/toolkit";
import { TFieldType, TFormValidators, TLoginData, TErrorState } from "../../../models/form";
import { ChangeEvent } from "react";
import { useSelector, useDispatch } from "../../../store/hooks";

export type TUseFormWithValidation<T> = {
  values:T;
  handleChange:(evt: ChangeEvent<HTMLInputElement>) => void;
  errors:TErrorState<T>;
  isValid:boolean;
}

export function useFormWithValidation<T>(
    selector: (state: RootState) => T,
    setFormValue: ActionCreatorWithPayload<TFieldType<T>>,
    validators: TFormValidators<T>
): TUseFormWithValidation<T> {
    const values = useSelector(selector);
    const [errors, setErrors] =
                React.useState<TErrorState<T>>(initError<T>(values));
    const [isValid, setIsValid] = React.useState(false);
    const dispatch = useDispatch();

    const handleChange = (evt: ChangeEvent<HTMLInputElement>) => {
        const input = evt.target;
        const value = input.value;
        const name = input.name as keyof T;
        const fieldIsValid = validators[name]?.validator(value) ?? true;
        dispatch(setFormValue({ field: name, value}));
        setErrors(prev => ({
          ...prev,
          [name]: !fieldIsValid ? validators[name]!.message : undefined
          })
        );
    };

     React.useEffect(() => {
        const formValues = values as Record<string, any>;
        const allFilled = Object.values(formValues).every(v =>
          String(v).trim() !== ''
        );

        const hasErrors = Object.values(errors).some(err =>
          err !== undefined
        );

        setIsValid(allFilled && !hasErrors);
    }, [values, errors]);

    return { values, handleChange, errors, isValid };
}


// Функция initError создаёт объект с такими же ключами , как у того,
//  с которым работает хук, но с пустыми строками в значениях
function initError<T>(a: T): TErrorState<T> {
    return Object.keys(a as object).reduce((acc, k) => {
        acc[k as keyof T] = ""; return acc
    }, {} as TErrorState<T>);
}