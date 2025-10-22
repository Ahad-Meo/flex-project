import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Input, Button, Typography, Alert } from "antd";
import { Mail, Lock } from "lucide-react";
import Authcontext from "../context/Authcontext";
import axios from "axios";

const { Title } = Typography;

function Login() {
  const [error, setError] = useState(null);
  
  const navigate = useNavigate();

const {login} = useContext(Authcontext)
 const onFinish = async(values) => {

  const result = await login(values)
 if(result.status=="OK"){
  navigate("/store")
 }
  

};
  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };
  // const handleLogin = (values) => {
  //   const { email, pwd } = values;

  //   if (email === "ahad@gmail.com" && pwd === "12345") {
      
  //     authcts.setislogin(true);
  //     navigate("/store");
  //   } else {
  //     setError("Login Tery bap ne krna ha");
  //   }
  // };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-b from-yellow-500 to-black px-4">
      <div className="w-full max-w-md bg-gradient-to-b from-green-700 to-black rounded-lg p-6 ">
        <Title level={3} className="text-center !mb-6 text-green-600">
          Login
        </Title>

        {/* Error Alert */}
        {error && (
          <Alert
            message={error}
            type="error"
            showIcon
            closable
            className="mb-4"
          />
        )}

        <Form  name="login"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          layout="vertical"
        className="">
          {/* Email */}
          <Form.Item
          className="text-yellow-500"
            name="email"
            label={<span className="text-yellow-500">Email</span>}
            rules={[
              { required: true, message: "Please enter your email!" },
              { type: "email", message: "Invalid email format!" },
            ]}
          >
            <Input
              prefix={<Mail size={18} className="text-gray-500" />}
              placeholder="Enter email"
            />
          </Form.Item>

          {/* Password */}
          <Form.Item
            name="password"
            label={<span className="text-yellow-500">Password</span>}
            rules={[{ required: true, message: "Please enter your password!" }]}
          >
            <Input.Password
              prefix={<Lock size={18} className="text-gray-500" />}
              placeholder="Enter password"
            />
          </Form.Item>

          {/* Button */}
          <Form.Item>
            <Button
              type=""
              htmlType="submit"
              className="w-full hover:!bg-green-700"
            >
              Login
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}

export default Login;
