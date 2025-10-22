import React, { useState } from "react";
import { Button, Form, Input, InputNumber } from "antd";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Create() {
  const [loading,setloding] = useState(false)
const Navigator = useNavigate()
 
  const onFinish = (values) => {
    setloding(true)
axios.post('https://68b91dd7b7154050432a0863.mockapi.io/flexProducts', values).then(function (response) {
  Navigator('/store')
  })
  .catch(function (error) {
    console.log(error);
  }) .finally(()=>setloding(false))



 
  
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-green-100 to-green-200">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-lg">
        <h1 className="text-2xl font-bold text-center text-green-700 mb-6">
          Create Product
        </h1>

        <Form
          name="basic"
          layout="vertical"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
          className="space-y-4"
        >
          {/* Image */}
          <Form.Item
            label={<span className="font-semibold text-gray-700">Image URL</span>}
            name="image"
            rules={[{ required: true, message: "Please input Product image!" }]}
          >
            <Input placeholder="Enter product image URL" className="rounded-lg" />
          </Form.Item>

          {/* Product Name */}
          <Form.Item
            label={<span className="font-semibold text-gray-700">Product Name</span>}
            name="name"
            rules={[{ required: true, message: "Please input product name!" }]}
          >
            <Input placeholder="Enter product name" className="rounded-lg" />
          </Form.Item>

          {/* Price */}
          <Form.Item
            label={<span className="font-semibold text-gray-700">Price</span>}
            name="price"
            rules={[{ required: true, message: "Please input product price!" }]}
          >
            <InputNumber min={10000} max={500000} placeholder="Enter price in $" className="rounded-lg" />
          </Form.Item>

          {/* Rating */}
          <Form.Item
            label={<span className="font-semibold text-gray-700">Rating</span>}
            name="rating"
            rules={[{ required: true, message: "Please input product rating!" }]}
          >
            <InputNumber min={0} max={5} placeholder="Enter rating (1-5)" className="rounded-lg" />
          </Form.Item>

          {/* Submit Button */}
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              className="!bg-green-600 hover:!bg-green-700 !rounded-lg !py-2 text-lg" loading={loading}
            >
              Submit
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}

export default Create;
