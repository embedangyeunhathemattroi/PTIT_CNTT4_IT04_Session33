import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

export default function ShoppingCart() {
  const result = useSelector((state: any) => state.cart.cart);
  const message = useSelector((state: any) => state.cart.message); // lấy message từ reducer
  const dispatch = useDispatch();

  const [quantities, setQuantities] = useState<{ [key: number]: number }>({});

  useEffect(() => {
    const initQuantities: any = {};
    result.forEach((item: any) => {
      initQuantities[item.id] = item.quantity;
    });
    setQuantities(initQuantities);
  }, [result]);

  // Cập nhật input số lượng
  const handleChange = (id: number, value: number) => {
    setQuantities((prev) => ({ ...prev, [id]: value }));
  };

  // Update số lượng trong giỏ
  const update = (item: any) => {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { id: item.id, stock: item.stock, quantity: quantities[item.id] },
    });
  };

  // Xoá sản phẩm
  const remove = (item: any) => {
    dispatch({ type: "DELETE", payload: { id: item.id } });
  };

  // Tổng tiền
  const total = result.reduce(
    (acc: number, item: any) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
      <div className="panel panel-danger">
        <div className="panel-heading">
          <h1 className="panel-title">Your Cart</h1>
        </div>
        <div className="panel-body">
          <table className="table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Name</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {result.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: "center" }}>
                    {/* Nếu vừa xoá hết → hiển thị delete, còn lại thì empty */}
                    {message === "Delete cart successfully"
                      ? "Delete cart successfully"
                      : "Empty product in your cart"}
                  </td>
                </tr>
              ) : (
                result.map((item: any, index: number) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.title}</td>
                    <td>${item.price}</td>
                    <td>
                      <input
                        type="number"
                        min="1"
                        value={quantities[item.id] || 1}
                        onChange={(e) =>
                          handleChange(item.id, Number(e.target.value))
                        }
                        style={{ width: "60px" }}
                      />
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => update(item)}
                        style={{ marginLeft: "5px" }}
                      >
                        Update
                      </button>
                    </td>
                    <td>
                      <button
                        className="btn btn-danger"
                        onClick={() => remove(item)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>

            <tfoot>
              <tr>
                <td colSpan={4}>
                  There are <b>{result.length}</b> items in your shopping cart
                </td>
                <td>
                  <b style={{ color: "red" }}>{total} USD</b>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Ô thông báo dưới giỏ hàng */}
      {message && (
        <div
          className={`alert ${
            message.includes("successfully")
              ? message.includes("Delete")
                ? "alert-danger"
                : "alert-success"
              : "alert-warning"
          }`}
        >
          {message}
        </div>
      )}
    </div>
  );
}
