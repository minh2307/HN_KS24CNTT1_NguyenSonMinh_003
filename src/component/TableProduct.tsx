import { PlusOutlined, SnippetsOutlined } from "@ant-design/icons";
import {
  Button,
  Checkbox,
  Form,
  Input,
  Pagination,
  Table,
  Tag,
  type FormProps,
  type TableProps,
} from "antd";
import React, { useEffect, useState } from "react";

type DataType = {
  key: React.Key;
  name?: string;
  price?: number;
  status?: boolean;
};

export const TableProduct = () => {
  const columns: TableProps<DataType>["columns"] = [
    {
      title: "Tên sản phẩm",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Giá",
      dataIndex: "price",
      key: "price",
      render: (price?: number) => price?.toLocaleString("vi-VN") + " đ",
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status: boolean) =>
        status ? (
          <Tag color="green">Còn hàng</Tag>
        ) : (
          <Tag color="red">Hết hàng</Tag>
        ),
    },
    {
      title: "Hành động",
      key: "action",
      render: (_, record) => (
        <>
          <Button
            color="primary"
            variant="outlined"
            className="me-3"
            onClick={() => handleToggle(record.key)}
          >
            Đánh dấu
          </Button>
          <Button
            color="danger"
            variant="outlined"
            onClick={() => handleDelete(record.key)}
          >
            Xoá
          </Button>
        </>
      ),
    },
  ];

  const [products, setProducts] = useState<DataType[]>([
    {
      key: "1",
      name: "Laptop Dell XPS 13",
      price: 29990000,
      status: true,
    },
    {
      key: "2",
      name: "Chuột Logitech MX Master 3S",
      price: 2490000,
      status: false,
    },
    {
      key: "3",
      name: "Bàn phím Keychron K6",
      price: 2190000,
      status: true,
    },
  ]);

  const onFinish: FormProps<DataType>["onFinish"] = (values) => {
    const newProduct: DataType = {
      key: String(products.length + 1),
      name: values.name,
      price: Number(values.price),
      status: values.status ?? false,
    };
    console.log(newProduct);

    setProducts([...products, newProduct]);
  };

  const handleToggle = (key: React.Key) => {
    setProducts(
      products.map((item) =>
        item.key === key ? { ...item, status: !item.status } : item
      )
    );
  };

  const handleDelete = (key: React.Key) => {
    setProducts(products.filter((item) => item.key !== key));
  };

  useEffect(() => {
    const stored = localStorage.getItem("products");
    if (stored) {
      setProducts(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  return (
    <>
      <div
        className="w-100 rounded-4 mb-4"
        style={{ height: "200px", background: "white" }}
      >
        <h4 className=" d-flex justify-content-center mb-5 pt-5 fw-bold">
          <PlusOutlined className="me-2" style={{ color: "#8472c7" }} /> Thêm
          sản phẩm mới
        </h4>
        <div className="d-flex flex-wrap justify-content-center">
          <Form
            name="basic"
            layout="inline"
            onFinish={onFinish}
            autoComplete="off"
          >
            <Form.Item<DataType>
              name="name"
              rules={[
                { required: true, message: "Tên sản phẩm không được để trống" },
              ]}
            >
              <Input placeholder="Tên sản phẩm" />
            </Form.Item>

            <Form.Item<DataType>
              name="price"
              rules={[
                { required: true, message: "Giá không được để trống" },
                { pattern: /^[0-9]+$/, message: "Giá phải là số" },
              ]}
            >
              <Input placeholder="Giá(đ)" />
            </Form.Item>

            <Form.Item<DataType> name="status" valuePropName="checked">
              <Checkbox>Còn hàng</Checkbox>
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit">
                Thêm
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>

      <div className="rounded-4" style={{ background: "white" }}>
        <h4 className="d-flex justify-content-center pt-4 pb-4">
          <SnippetsOutlined className="me-2" /> Danh sách sản phẩm
        </h4>
        <Table<DataType>
          columns={columns}
          dataSource={products}
          pagination={false}
        />
      </div>
      <div className="d-flex justify-content-end mt-5">
        <Pagination
          defaultPageSize={1}
          defaultCurrent={2}
          total={products.length}
          showTotal={(total) => <div>Tổng số bản ghi: {total}</div>}
        />
      </div>
    </>
  );
};
