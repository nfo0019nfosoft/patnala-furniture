const API ="https://furniturebackend-j767.onrender.com";

let token = localStorage.getItem("token");

let editId = null;

// 🔐 AUTO LOGIN
if (token) {
  showDashboard();
}

// 🔑 LOGIN
async function login() {

  const res = await fetch(API + "/auth/login", {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      username: document.getElementById("username").value,
      password: document.getElementById("password").value
    })
  });

  if (!res.ok) {

    const text = await res.text();

    alert(text);

    return;
  }

  const data = await res.json();

  token = data.token;

  localStorage.setItem("token", token);

  showDashboard();
}

// 🎛️ SHOW DASHBOARD
function showDashboard() {

  document.getElementById("loginBox").style.display = "none";

  document.getElementById("dashboard").style.display = "block";

  loadProducts();
}

// ➕ ADD / UPDATE PRODUCT
async function addProduct() {

  const productData = {

    collectionName:
      document.getElementById("collectionName").value,

    name:
      document.getElementById("name").value,

    price:
      document.getElementById("price").value,

    category:
      document.getElementById("category").value,

    image:
      document.getElementById("image").value,

    description:
      document.getElementById("description").value
  };

  // ✏️ UPDATE PRODUCT
  if (editId) {

    await fetch(API + "/products/" + editId, {

      method: "PUT",

      headers: {
        "Content-Type": "application/json",
        "Authorization": token
      },

      body: JSON.stringify(productData)
    });

    alert("Product Updated ✅");

    editId = null;

  } else {

    // ➕ ADD PRODUCT
    await fetch(API + "/products", {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
        "Authorization": token
      },

      body: JSON.stringify(productData)
    });

    alert("Product Added ✅");
  }

  clearForm();

  loadProducts();
}

// 📦 LOAD PRODUCTS
async function loadProducts() {

  const res = await fetch(API + "/products");

  const data = await res.json();

  document.getElementById("list").innerHTML =
    data.map(p => `

      <div style="
        margin:10px;
        padding:15px;
        background:#334155;
        border-radius:12px;
      ">

        <img src="${p.image}"
             width="100"
             style="
               border-radius:10px;
               object-fit:cover;
             ">

        <br><br>

        <b>${p.name}</b>

        <br>

        ${p.collectionName || ""}

        <br>

        ₹${p.price} | ${p.category}

        <br><br>

        <!-- EDIT BUTTON -->
        <button onclick='editProduct(${JSON.stringify(p)})'>

          Edit

        </button>

        <!-- DELETE BUTTON -->
        <button onclick="deleteProduct('${p._id}')"
                style="background:crimson;">

          Delete

        </button>

      </div>

    `).join("");
}

// ✏️ EDIT PRODUCT
function editProduct(product) {

  editId = product._id;

  document.getElementById("collectionName").value =
    product.collectionName || "";

  document.getElementById("name").value =
    product.name;

  document.getElementById("price").value =
    product.price;

  document.getElementById("category").value =
    product.category;

  document.getElementById("image").value =
    product.image;

  document.getElementById("description").value =
    product.description;

  // 🔥 TOP KI SCROLL
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// ❌ DELETE PRODUCT
async function deleteProduct(id) {

  await fetch(API + "/products/" + id, {

    method: "DELETE",

    headers: {
      "Authorization": token
    }
  });

  loadProducts();
}

// 🧹 CLEAR FORM
function clearForm() {

  document.getElementById("collectionName").value = "";

  document.getElementById("name").value = "";

  document.getElementById("price").value = "";

  document.getElementById("category").value = "cot";

  document.getElementById("image").value = "";

  document.getElementById("description").value = "";
}

// 🔓 LOGOUT
function logout() {

  localStorage.removeItem("token");

  location.reload();
}