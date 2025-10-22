import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Input, Button, Typography, Alert } from "antd";
import { User, Mail, Lock, UserCircle } from "lucide-react";
import Authcontext from "../context/Authcontext";

const { Title } = Typography;

function Register() {
  const [error, setError] = useState(null);
  const { signup } = useContext(Authcontext); // ✅ spelling correct
  const navigate = useNavigate();

  const onFinish = async (values) => {
    const result = await signup(values);
    if (result.status === "OK") {
      navigate("/login");
    } else {
      setError(result.message); // ✅ error show
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-6">
        <Title level={3} className="text-center !mb-6 text-green-600">
          Register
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

        <Form
          name="register"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          layout="vertical"
        >
          {/* Name */}
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: "Please enter your name!" }]}
          >
            <Input
              prefix={<User size={18} className="text-gray-500" />}
              placeholder="Enter name"
            />
          </Form.Item>

          {/* Email */}
          <Form.Item
            name="email"
            label="Email"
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
            label="Password"
            rules={[{ required: true, message: "Please enter your password!" }]}
          >
            <Input.Password
              prefix={<Lock size={18} className="text-gray-500" />}
              placeholder="Enter password"
            />
          </Form.Item>

          {/* Gender */}
          <Form.Item
            name="gender"
            label="Gender"
            rules={[{ required: true, message: "Please enter your gender!" }]}
          >
            <Input
              prefix={<UserCircle size={18} className="text-gray-500" />}
              placeholder="Enter gender"
            />
          </Form.Item>

          {/* Button */}
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="w-full bg-green-600 hover:!bg-green-700"
            >
              Register
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}

export default Register;
