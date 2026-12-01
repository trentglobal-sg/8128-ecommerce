import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from 'yup';
import { useFlashMessage } from "./FlashMessageStore";
import { useLocation } from "wouter";
import { useJWT } from "./userStore";

export default function LoginPage() {

    const { showMessage} = useFlashMessage();
    const [, setLocation] = useLocation();
    const {setJWT} = useJWT();

    const initialValues = {
        email: "",
        password: ""
    }

    const handleSubmit = async function (values, formikHelpers) {
        try {
            const response = await axios.post(import.meta.env.VITE_API_URL + "/users/login", values);
            console.log(response.data);
            setJWT(response.data.token)
            showMessage("Login successful", "success");
            setLocation('/');
        } catch (e) {
            showMessage("Unable to login", "danger")
        } finally {
            formikHelpers.setSubmitting(false);
        }
    
    }

    const validationSchema = Yup.object({
        email: Yup.string().email("Invalid email address").required(),
        password: Yup.string().required("Please enter your password")
    })

    return <div className="container">
        <h1>Login</h1>
        <Formik
            initialValues={initialValues}
            onSubmit={handleSubmit}
            validationSchema={validationSchema}
        >
            {
                formik => (
                    <Form>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email</label>
                            <Field name="email" type="email" id="email" className="form-control" />
                            <ErrorMessage name="email"
                                component="div"
                                className="alert-danger" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">Password</label>
                            <Field name="password" type="password" id="password" className="form-control" />
                            <ErrorMessage name="password"
                                component="div"
                                className="alert-danger" />
                        </div>
                        <button className="btn btn-primary mt-2 mb-2"
                            disabled={formik.isSubmitting}
                            type="submit"
                        >Login</button>
                    </Form>
                )
            }
        </Formik>
    </div>
}