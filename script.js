// 模擬從 localStorage 取得顧客端訂單
function loadOrders() {
  const ordersDiv = document.getElementById("orders");
  ordersDiv.innerHTML = "";
  const orders = JSON.parse(localStorage.getItem("orders") || "[]");

  if (orders.length === 0) {
    ordersDiv.innerHTML = "<p>目前沒有訂單</p>";
    return;
  }

  orders.forEach((order, index) => {
    const div = document.createElement("div");
    div.className = "order";
    div.innerHTML = `<p><strong>訂單 ${index+1}</strong></p>
                     <pre>${JSON.stringify(order, null, 2)}</pre>
                     <button onclick="removeOrder(${index})">完成/刪除</button>`;
    ordersDiv.appendChild(div);
  });
}

function removeOrder(index) {
  const orders = JSON.parse(localStorage.getItem("orders") || "[]");
  orders.splice(index, 1);
  localStorage.setItem("orders", JSON.stringify(orders));
  loadOrders();
}

// 初始化載入
loadOrders();
