import { Formik, Field, Form, ErrorMessage } from "formik"
import * as Yup from 'yup';  // import everything from the `yup` module and put them into an object named `Yup`
import { useFlashMessage } from "./FlashMessageStore";
import { useEffect, useState } from "react";
import axios from "axios";
import { useJWT } from "./userStore";


export default function ProfilePage() {

    const { showMessage } = useFlashMessage();
    const { jwt } = useJWT();

    const [initialValues, setInitialValues] = useState({
        name: "",
        email: "",
        salutation: "",
        marketingPreferences: [],
        country: ""
    })

    const validationSchema = Yup.object({
        name: Yup.string().required('Name is required'),
        email: Yup.string().email('Invalid email format detected').required('Email is required'),
        salutation: Yup.string().required('Saluation is required'),
        country: Yup.string().required("Country is required")
    })

    const handleSubmit = async (values, formikHelper) => {
        try {
            await axios.put(
                import.meta.env.VITE_API_URL + "/users/me",
                values,
                {
                    headers: {
                        Authorization: 'Bearer ' + jwt
                    }
                }
            )
            showMessage("Profile has been updated", "success");
        } catch (e) {
            showMessage("Unable to update profile, please try again later", "danger");

        } finally {
            formikHelper.setSubmitting(false);
        }
    }

    useEffect(() => {
        async function loadData() {
            const response = await axios.get(
                import.meta.env.VITE_API_URL + "/users/me",
                {
                    headers: {
                        Authorization: 'Bearer ' + jwt
                    }
                }
            );
            setInitialValues(response.data)
        }
        loadData();
    }, [])

    return <div className="container mt-3">
        <h1>Profile</h1>
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            enableReinitialize
        >
            {
                (formik) => (<Form>
                    <div className="mb-3">
                        <label htmlFor="name">Name</label>
                        <Field
                            type="text"
                            className="form-control"
                            id="name"
                            name="name"
                        />
                    </div>
                    <ErrorMessage name="name"
                        component="div"
                        className="text-danger"
                    />

                    <div className="mb-3">
                        <label>Email:</label>
                        <Field
                            type="email"
                            className="form-control"
                            id="email"
                            name="email"></Field>
                    </div>
                    <ErrorMessage name="email"
                        component="div"
                        className="text-danger"
                    />

                    <div className="mb-3">
                        <label className="form-label">Salutation</label>
                        <div>
                            <div className="form-check form-check-inline">
                                <Field
                                    className="form-check-input"
                                    type="radio"
                                    name="salutation"
                                    id="mr"
                                    value="Mr"
                                />
                                <label className="form-check-label" htmlFor="mr">Mr</label>
                            </div>

                            <div className="form-check form-check-inline">
                                <Field
                                    className="form-check-input"
                                    type="radio"
                                    name="salutation"
                                    id="ms"
                                    value="Ms"
                                />
                                <label className="form-check-label" htmlFor="ms.">Ms.</label>
                            </div>

                            <div className="form-check form-check-inline">
                                <Field
                                    className="form-check-input"
                                    type="radio"
                                    name="salutation"
                                    id="mrs"
                                    value="Mrs"
                                />
                                <label className="form-check-label" htmlFor="mrs.">Mrs.</label>
                            </div>
                        </div>
                    </div>
                    <ErrorMessage name="salutation"
                        component="div"
                        className="text-danger"
                    />

                    <div className="mb-3">
                        <label className="form-label">Marketing Preferences</label>

                        <div className="form-check" key="1">
                            <Field
                                type="checkbox"
                                name="marketingPreferences"
                                value="1"
                                className="form-check-input"
                                id="marketing-1"
                            />
                            <label
                                className="form-check-label"
                                htmlFor='marketing-1'
                            >
                                Email Marketing
                            </label>
                        </div>

                        <div className="form-check" key="2">
                            <Field
                                type="checkbox"
                                name="marketingPreferences"
                                value="2"
                                className="form-check-input"
                                id="marketing-2"
                            />
                            <label
                                className="form-check-label"
                                htmlFor='marketing-2'
                            >
                                SMS Marketing
                            </label>
                        </div>

                    </div>

                    <div className="mb-3">
                        <label className="form-label">Country</label>
                        <Field as="select"
                            className="form-select"
                            id="country"
                            name="country"
                        >
                            <option value="">Select Country</option>
                            <option value="sg">Singapore</option>
                            <option value="my">Malaysia</option>
                            <option value="in">Indonesia</option>
                            <option value="th">Thailand</option>

                        </Field>
                    </div>
                    <ErrorMessage name="country"
                        component="div"
                        className="text-danger"
                    />

                    <button type="submit"
                        className="btn btn-primary mb-2"
                        disabled={formik.isSubmitting}
                    >Update</button>

                </Form>)
            }
        </Formik>
    </div>
}