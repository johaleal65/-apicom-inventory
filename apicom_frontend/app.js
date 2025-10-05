let token = "";

// 🔐 LOGIN
async function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const response = await fetch("http://localhost/apicom/api/auth.php?action=login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  const data = await response.json();

  if (data.token) {
    token = data.token;
    alert("Inicio de sesión exitoso ✅");
    document.getElementById("login").style.display = "none";
    document.getElementById("productos").style.display = "block";
  } else {
    alert("Error al iniciar sesión ❌");
  }
}

// 📦 CREAR PRODUCTO
async function agregarProducto() {
  const name = document.getElementById("name").value;
  const description = document.getElementById("description").value;
  const quantity = document.getElementById("quantity").value;

  const formData = new FormData();
  formData.append("name", name);
  formData.append("description", description);
  formData.append("quantity", quantity);

  const response = await fetch("http://localhost/apicom/api/products.php", {
    method: "POST",
    headers: { "Authorization": `Bearer ${token}` },
    body: formData
  });

  const data = await response.json();

  if (data.ok) {
    alert("Producto registrado correctamente 🟢");
    document.getElementById("name").value = "";
    document.getElementById("description").value = "";
    document.getElementById("quantity").value = "";
  } else {
    alert("Error al registrar producto ⚠️");
  }
}
