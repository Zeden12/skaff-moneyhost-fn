import React from "react";
import AuthLayout from "../../components/auth/AuthLayout";
import SignupForm from "../../components/auth/SignupForm";
import signupImage from "../../assets/images/signup.png";

const Signup: React.FC = () => (
  <AuthLayout image={signupImage} alt="Signup Illustration">
    <SignupForm />
  </AuthLayout>
);

export default Signup;
