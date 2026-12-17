import { filterProducts } from "./search.js";
import { addItem, removeItem, setQuantity, summarize } from "./cart.js";
import { loadCart, saveCart } from "./storage.js";

const productList = document.querySelector("#products");
const message = document.querySelector("#message");
const count = document.querySelector("#count");
const searchInput = document.querySelector("#search");
const resetButton = document.querySelector("#reset");
const cartList = document.querySelector("#cart");
const cartError = document.querySelector("#cart-error");
const summaryElement = document.querySelector("#summary");
const photos = {
  P01: { src: "images/mug_photo.png", alt: "파란색 머그컵" },
  P02: { src: "images/pouch_photo.png", alt: "노란색 지퍼 파우치" },
  P03: { src: "images/desk_scene.png", alt: "남색 노트" },
};
const priceFormatter = new Intl.NumberFormat("ko-KR");
const state = { cart: [] };
let availableProducts = [];
let cartErrorMessage = "";

function renderCart() {
  const { subtotal, shipping, payable } = summarize(state.cart, availableProducts);
  summaryElement.textContent = `소계 ${priceFormatter.format(subtotal)}원 · 배송비 ${priceFormatter.format(shipping)}원 · 합계 ${priceFormatter.format(payable)}원`;

  if (state.cart.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.textContent = "장바구니가 비어 있습니다.";
    cartList.replaceChildren(emptyMessage);
    return;
  }

  const rows = state.cart.map((item, index) => {
    const product = availableProducts.find(({ id }) => id === item.productId);
    const row = document.createElement("li");
    const description = document.createElement("span");
    description.textContent = `${product.name} - ${priceFormatter.format(product.price)}원`;

    const label = document.createElement("label");
    const input = document.createElement("input");
    input.id = `cart-quantity-${index}`;
    input.type = "number";
    input.min = "1";
    input.max = "99";
    input.step = "1";
    input.value = item.quantity;
    label.htmlFor = input.id;
    label.textContent = `${product.name} 수량`;
    input.addEventListener("change", () => {
      update(() => setQuantity(state.cart, item.productId, Number(input.value)), cartError || message);
    });

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = `${product.name} 삭제`;
    removeButton.addEventListener("click", () => {
      update(() => removeItem(state.cart, item.productId));
    });

    row.append(description, label, input, removeButton);
    return row;
  });

  cartList.replaceChildren(...rows);
}

function update(change, errorElement = message) {
  try {
    state.cart = change();
  } catch (error) {
    renderCart();
    cartErrorMessage = `${error.message} (1~99 사이의 정수만 입력할 수 있습니다)`;
    errorElement.textContent = cartErrorMessage;
    return;
  }

  if (message.textContent === cartErrorMessage) {
    message.textContent = "";
  }
  if (cartError && cartError.textContent === cartErrorMessage) {
    cartError.textContent = "";
  }
  cartErrorMessage = "";

  try {
    saveCart(localStorage, state.cart);
  } catch (error) {
    renderCart();
    cartErrorMessage = `장바구니를 저장하지 못했습니다: ${error.message}`;
    message.textContent = cartErrorMessage;
    return;
  }

  renderCart();
}

renderCart();

resetButton.addEventListener("click", () => {
  searchInput.value = "";
});

async function loadProducts() {
  try {
    const response = await fetch("./products.json");
    if (!response.ok) {
      message.textContent = `상품 데이터를 불러오지 못했습니다. (HTTP ${response.status})`;
      return;
    }

    const products = await response.json();
    if (!Array.isArray(products)) {
      message.textContent = "상품 데이터 형식이 올바르지 않습니다.";
      return;
    }

    const validProducts = products.filter(
      (product) => product != null && Number.isInteger(product.price) && product.price >= 0
    );
    availableProducts = validProducts;
    const { cart, warning } = loadCart(localStorage, validProducts);
    state.cart = cart;
    renderCart();
    if (validProducts.length === 0) {
      message.textContent = warning || "등록된 상품이 없습니다.";
      return;
    }

    function renderProducts(productsToRender) {
      const cards = productsToRender.map((product) => {
        const card = document.createElement("li");
        card.className = "product-card";

        const image = document.createElement("div");
        image.className = "product-image";

        const number = document.createElement("span");
        number.className = "product-number";
        number.textContent = product.id;

        image.append(number);
        const photo = Object.prototype.hasOwnProperty.call(photos, product.id) ? photos[product.id] : null;
        if (photo) {
          const picture = document.createElement("img");
          picture.className = "product-photo";
          picture.src = photo.src;
          picture.alt = photo.alt;
          image.append(picture);
        } else {
          const icon = document.createElement("span");
          icon.className = "product-icon";
          icon.textContent = "✳";
          icon.setAttribute("aria-hidden", "true");
          image.append(icon);
        }

        const detail = document.createElement("div");
        detail.className = "product-detail";
        const category = document.createElement("p");
        category.className = "product-category";
        category.textContent = "BARAM EVERYDAY";
        const name = document.createElement("h3");
        name.textContent = product.name;
        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = `${priceFormatter.format(product.price)}원`;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "product-button";
        button.textContent = `${product.name} 담기`;
        button.addEventListener("click", () => {
          update(() => addItem(state.cart, product.id, 1));
        });
        detail.append(category, name, price, button);
        card.append(image, detail);
        return card;
      });

      productList.replaceChildren(...cards);
      if (count) {
        count.textContent = `상품 ${productsToRender.length}개`;
      }
      message.textContent = productsToRender.length === 0
        ? "검색 결과가 없습니다. 검색 초기화를 눌러 전체 상품을 보세요."
        : "";
    }

    function updateProducts() {
      renderProducts(filterProducts(validProducts, searchInput.value));
    }

    searchInput.addEventListener("input", updateProducts);
    resetButton.addEventListener("click", updateProducts);
    updateProducts();
    if (warning) {
      message.textContent = warning;
    }
  } catch (error) {
    console.error("상품을 불러오는 중 오류가 발생했습니다.", error);
    message.textContent = "상품 데이터를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.";
  }
}

loadProducts();
