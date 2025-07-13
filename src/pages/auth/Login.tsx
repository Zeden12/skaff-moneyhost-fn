import React from "react";
import AuthLayout from "../../components/auth/AuthLayout";
import LoginForm from "../../components/auth/LoginForm";
import loginImage from "../../assets/images/login.png";

const Login: React.FC = () => (
  <AuthLayout image={loginImage} alt="Login Illustration">
    <LoginForm />
  </AuthLayout>
);

export default Login;
