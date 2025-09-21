type Action = {
  type: string;
  payload?: any;
};

const initialState = {
  cart: JSON.parse(localStorage.getItem("cart") || "[]"),
  message: "", // thêm field message
};

function saveToStorage(cart: any) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

export const reducerCart = (state = initialState, action: Action) => {
  let updatedCart = [...state.cart];

  switch (action.type) {
    case "ADD_TO_CART": {
      const { product, stock, quantity } = action.payload;
      const exist = updatedCart.find((item) => item.id === product.id);

      if (exist) {
        if (exist.quantity + quantity > stock) {
          return { ...state, message: "Số lượng sản phẩm vượt quá số lượng trong kho" };
        }
        exist.quantity += quantity;
      } else {
        updatedCart.push({ ...product, quantity });
      }
      saveToStorage(updatedCart);
      return { ...state, cart: updatedCart, message: "Add to cart successfully" };
    }

    case "UPDATE_QUANTITY": {
      const { id, stock, quantity } = action.payload;

      if (quantity > stock) {
        return { ...state, message: "Số lượng sản phẩm vượt quá số lượng trong kho" };
      }

      updatedCart = updatedCart.map((item) =>
        item.id === id ? { ...item, quantity } : item
      );

      saveToStorage(updatedCart);
      return { ...state, cart: updatedCart, message: "Update cart successfully" };
    }

    case "DELETE": {
      if (!window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
        return state;
      }
      updatedCart = updatedCart.filter((item) => item.id !== action.payload.id);
      saveToStorage(updatedCart);
      return { ...state, cart: updatedCart, message: "Delete cart successfully" };
    }

    default:
      return state;
  }
};
