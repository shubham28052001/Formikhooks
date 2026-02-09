import React from 'react'
import { useFormik } from 'formik'
import * as Yup from "yup"
export default function Formikusinghooks() {

    const formik = useFormik({
        initialValues: {
            firstname: "",
            lastname: "",
            email: "",
            password: "",
            education: "",
            confirmpassword: "",
            gender: "",
            skills: [],
            agree: false
        },

        validationSchema: Yup.object({
            firstname: Yup.string()
                .min(4, "Minimum 4 characters")
                .required("Firstname is required"),

            lastname: Yup.string()
                .min(4, "Minimum 4 characters")
                .required("Lastname is required"),

            email: Yup.string()
                .email("Invalid email")
                .required("Email is required"),

            password: Yup.string()
                .min(6, "Minimum 6 characters")
                .required("Password is required"),

            confirmpassword: Yup.string()
                .oneOf([Yup.ref("password")], "Password not match")
                .required("Confirm password is required"),

            education: Yup.string()
                .required("Education is required"),

            gender: Yup.string()
                .required("Gender is required"),

            skills: Yup.array()
                .min(1, "Select at least one skill")
                .required("Skills required"),

            agree: Yup.boolean()
                .oneOf([true], "Accept terms & conditions")
        }),


        // validate: (values) => {
        //     const error = {};
        //     if (!values.firstname) {
        //         error.firstname = "firstname is Required"
        //     } else if (values.firstname.length < 4) {
        //         error.firstname = "upto 4"
        //     }

        //     if (!values.lastname) {
        //         error.lastname = "lastname is Required"
        //     }
        //     if (!values.email) {
        //         error.email = "email is Required"
        //     }
        //     if (!values.password) {
        //         error.password = "password is Required"
        //     } else if (values.password.length < 6) {
        //         error.password = "password upto 6"
        //     }

        //     if (!values.education) {
        //         error.education = "education is Required"
        //     }
        //     if (!values.confirmpassword) {
        //         error.confirmpassword = "confirm password is Required"
        //     } else if (values.confirmpassword !== values.password) {
        //         error.confirmpassword = "password does not matched"
        //     }

        //     if (!values.gender) {
        //         error.gender = "please select one"
        //     }

        //     if (values.skills.length === 0) {
        //         error.skills = "please select at least one skill"
        //     }
        //     if (values.agree === false) {
        //         error.agree = "please tick accept"
        //     }

        //     return error;
        // },

        onSubmit: ((values) => {
            console.log(values);
            formik.handleReset();
        })
    });

    return (
        <form onSubmit={formik.handleSubmit}>
            <input type="text" name='firstname' placeholder='firstname' onChange={formik.handleChange} value={formik.values.firstname} />
            {formik.errors.firstname && <p>{formik.errors.firstname}</p>}

            <input type="text" name="lastname" placeholder='lastname' onChange={formik.handleChange} value={formik.values.lastname} />
            {formik.errors.lastname && <p>{formik.errors.lastname}</p>}

            <input type="email" name='email' placeholder='email' onChange={formik.handleChange} value={formik.values.email} />
            {formik.errors.email && <p>{formik.errors.email}</p>}

            <input type="password" name='password' placeholder='password' onChange={formik.handleChange} value={formik.values.password} />
            {formik.errors.password && <p>{formik.errors.password}</p>}

            <input type="password" name='confirmpassword' placeholder='confirmpassword' onChange={formik.handleChange} value={formik.values.confirmpassword} />
            {formik.errors.confirmpassword && <p>{formik.errors.confirmpassword}</p>}

            <select name="education" value={formik.values.education} onChange={formik.handleChange}>
                <option value="">select education</option>
                <option value="graduate">graduate</option>
                <option value="postgraduate">postgraduate</option>
            </select>
            {formik.errors.education && <p>{formik.errors.education}</p>}

            <input type="radio" name='gender' value="male" checked={formik.values.gender === "Male"} onChange={formik.handleChange} />Male
            <input type="radio" name='gender' value="FeMale" checked={formik.values.gender === "FeMale"} onChange={formik.handleChange} />FeMale
            {formik.errors.gender && <p>{formik.errors.gender}</p>}

            <input type="checkbox" name='skills' checked={formik.values.skills.includes("Cricket")} value="Cricket" onChange={formik.handleChange} />Cricket
            <input type="checkbox" name='skills' checked={formik.values.skills.includes("Football")} value="Football" onChange={formik.handleChange} />Football
            {formik.errors.skills && <p>{formik.errors.skills}</p>}

            <input type="checkbox" name='agree' checked={formik.values.agree} onChange={formik.handleChange} />Agree
            {formik.errors.agree && <p>{formik.errors.agree}</p>}

            <button type='submit'>save</button>
        </form>
    )
}
