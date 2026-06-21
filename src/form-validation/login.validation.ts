import * as Yup from 'yup'

// Define the IFLogin interface
export interface IFLogin {
    email: string
    password: string
    remember_me?: boolean
}

export const useLoginValidation = () => {
    const schema = Yup.object<IFLogin>().shape({
        email: Yup.string().required('Email or Username is required'),
        password: Yup.string().required('Password is required'),
        remember_me: Yup.boolean(),
    })

    // Initial values for Formik
    const initialLoginValues: IFLogin = {
        email: '',
        password: '',
        remember_me: false,
    }

    return { schema, initialLoginValues }
}
