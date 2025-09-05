import { PlusOutlined } from "@ant-design/icons";
import { Button, Checkbox, Form, Input, type FormProps } from "antd";
import React from "react";

type FieldType = {
  name?: string;
  price?: number;
  status?: boolean;
};

export const AddProduct = () => {
  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    console.log("Success:", values);
  };

  const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (
    errorInfo
  ) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div
      className="w-100 rounded-4 mb-4"
      style={{ height: "200px", background: "white" }}
    >
      <h4 className=" d-flex justify-content-center mb-5 pt-5 fw-bold">
        <PlusOutlined className="me-2" style={{ color: "#8472c7" }} /> Thêm sản
        phẩm mới
      </h4>
      <div className="d-flex flex-wrap justify-content-center">
        <Form
          name="basic"
          layout="inline"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item<FieldType>
            name="name"
            rules={[
              { required: true, message: "Tên sản phẩm không được để trống" },
            ]}
          >
            <Input placeholder="Tên sản phẩm" />
          </Form.Item>

          <Form.Item<FieldType>
            name="price"
            rules={[{ required: true, message: "Giá không được để trống" }]}
          >
            <Input placeholder="Giá(đ)" />
          </Form.Item>

          <Form.Item<FieldType>
            name="status"
            valuePropName="checked"
            label={null}
          >
            <Checkbox>Còn hàng</Checkbox>
          </Form.Item>

          <Form.Item label={null}>
            <Button type="primary" htmlType="submit">
              Thêm
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};
