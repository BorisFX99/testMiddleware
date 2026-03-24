// Тип, описывающий данные, с которыми работает
// форма, — почту и пароль пользователя
export type TLoginData = {
    email: string,
    password: string
}

// Этот тип описывает конкретное поле формы:
// field — содержит название поля (в нашем случае email или password)
// value — значение для этого поля
export type TFieldType<T> = {
    field: keyof T;
    value: string;
}


// Тип для валидатора!
export type TFormValidators<T> = {
    [key in keyof T]: {
        validator: (value: string) => boolean,
        message: string,
    }
};

// Тип для ошибок!
export type TErrorState<T> = { [key in keyof T]: string};