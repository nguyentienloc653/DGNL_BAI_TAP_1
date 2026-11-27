// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).
// Xoá đoạn return bên dưới khi bắt đầu làm bài.
import {useState} from "react";
import sampleProducts, { categoryNames } from "./data/sample.js";

const EMPTY = {
  name: "",
  sku: "",
  category: "keyboard",
  price: "",
  stock: "",
  status: "active",
};

const formatVND = (n) => {
  return `${Number(n).toLocaleString("vi-VN")} ₫`;
};

export default function App() {
  const [products, setProducts] = useState(sampleProducts)

  // Quản lý form thêm và sửa
  const [form, setForm] = useState(null);

  // Mở form thêm sản phẩm
  const openAdd = () => {
    setForm({ ...EMPTY });
  };

  // Mở form sửa sản phẩm
  const openEdit = (product) => {
    setForm({ ...product });
  };

  // Đóng form
  const close = () => {
    setForm(null);
  };

  // Cập nhật dữ liệu form
  const set = (key, value) => {
    setForm((f) => ({
      ...f,
      [key]: value,
    }));
  };

  // Xóa sản phẩm
  const remove = (product) => {
    if (window.confirm(`Xóa sản phẩm "${product.name}"?`)) {
      setProducts((list) =>
          list.filter((item) => item.id !== product.id)
      );
    }
  };

  // Lưu sản phẩm
  const save = (e) => {
    e.preventDefault();

    const item = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    };

    // Nếu có ID thì cập nhật sản phẩm
    if (item.id) {
      setProducts((list) =>
          list.map((product) =>
              product.id === item.id ? item : product
          )
      );
    } else {
      // Nếu chưa có ID thì thêm sản phẩm mới
      const nextId =
          Math.max(0, ...products.map((product) => product.id)) + 1;

      setProducts((list) => [
        { ...item, id: nextId },
        ...list,
      ]);
    }

    close();
  };

  return (
      <div className="om">
        {/* Header */}
        <header className="om-bar">
          OfficeMart Admin
        </header>

        <main className="om-main">
          {/* Tiêu đề và nút thêm */}
          <div className="om-head">
            <h1>Sản phẩm</h1>

            <button
                className="om-btn-primary"
                onClick={openAdd}
            >
              Thêm sản phẩm
            </button>
          </div>

          {/* Bảng danh sách sản phẩm */}
          <div className="om-card">
            <table>
              <thead>
              <tr>
                <th>Tên</th>
                <th>SKU</th>
                <th>Danh mục</th>
                <th>Giá</th>
                <th className="om-stock">Tồn kho</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
              </thead>

              <tbody>
              {products.map((p) => (
                  <tr key={p.id}>
                    <td>{p.name}</td>

                    <td>{p.sku}</td>

                    {/* Hiển thị tên danh mục */}
                    <td>
                      {categoryNames[p.category] || p.category}
                    </td>

                    <td>{formatVND(p.price)}</td>

                    {/* Kiểm tra tồn kho */}
                    <td className="om-stock">
                      {p.stock === 0 ? (
                          <span className="om-out">
                        Hết hàng
                      </span>
                      ) : (
                          p.stock
                      )}
                    </td>

                    {/* Hiển thị trạng thái */}
                    <td>
                    <span
                        className={`om-badge ${
                            p.status === "active"
                                ? "om-on"
                                : "om-off"
                        }`}
                    >
                      {p.status === "active"
                          ? "Đang bán"
                          : "Ngừng bán"}
                    </span>
                    </td>

                    {/* Các thao tác */}
                    <td>
                      <div className="om-act">
                        <button
                            className="om-edit"
                            onClick={() => openEdit(p)}
                        >
                          Sửa
                        </button>

                        <button
                            className="om-del"
                            onClick={() => remove(p)}
                        >
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
              ))}

              {/* Khi không có sản phẩm */}
              {products.length === 0 && (
                  <tr>
                    <td colSpan={7} className="om-empty">
                      Chưa có sản phẩm nào. Bấm "Thêm sản phẩm"
                      để bắt đầu.
                    </td>
                  </tr>
              )}
              </tbody>
            </table>
          </div>
        </main>

        {/* Form thêm và sửa sản phẩm */}
        {form && (
            <div
                className="om-overlay"
                onClick={close}
            >
              <form
                  className="om-modal"
                  onClick={(e) => e.stopPropagation()}
                  onSubmit={save}
              >
                <h2>
                  {form.id ? "Sửa sản phẩm" : "Thêm sản phẩm"}
                </h2>

                {/* Tên sản phẩm */}
                <label className="om-field">
                  Tên
                  <input
                      required
                      value={form.name}
                      onChange={(e) =>
                          set("name", e.target.value)
                      }
                  />
                </label>

                <div className="om-row">
                  {/* SKU */}
                  <label className="om-field">
                    SKU
                    <input
                        required
                        value={form.sku}
                        onChange={(e) =>
                            set("sku", e.target.value)
                        }
                    />
                  </label>

                  {/* Danh mục */}
                  <label className="om-field">
                    Danh mục
                    <select
                        required
                        value={form.category}
                        onChange={(e) =>
                            set("category", e.target.value)
                        }
                    >
                      {Object.entries(categoryNames).map(
                          ([key, name]) => (
                              <option key={key} value={key}>
                                {name}
                              </option>
                          )
                      )}
                    </select>
                  </label>
                </div>

                <div className="om-row">
                  {/* Giá */}
                  <label className="om-field">
                    Giá (₫)
                    <input
                        required
                        type="number"
                        min="0"
                        value={form.price}
                        onChange={(e) =>
                            set("price", e.target.value)
                        }
                    />
                  </label>

                  {/* Tồn kho */}
                  <label className="om-field">
                    Tồn kho
                    <input
                        required
                        type="number"
                        min="0"
                        value={form.stock}
                        onChange={(e) =>
                            set("stock", e.target.value)
                        }
                    />
                  </label>
                </div>

                {/* Trạng thái */}
                <label className="om-field">
                  Trạng thái
                  <select
                      value={form.status}
                      onChange={(e) =>
                          set("status", e.target.value)
                      }
                  >
                    <option value="active">Đang bán</option>
                    <option value="inactive">Ngừng bán</option>
                  </select>
                </label>

                {/* Nút thao tác */}
                <div className="om-foot">
                  <button
                      type="button"
                      className="om-edit"
                      onClick={close}
                  >
                    Hủy
                  </button>

                  <button
                      type="submit"
                      className="om-btn-primary"
                  >
                    Lưu
                  </button>
                </div>
              </form>
            </div>
        )}
      </div>
  );
}
