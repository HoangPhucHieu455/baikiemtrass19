let contacts = [
  { name: "Nguyễn Văn An", phone: "0901234567", email: "nguyenvanan@email.com" },
  { name: "Trần Thị Bình", phone: "0912345678", email: "tranthibinh@email.com" },
  { name: "Lê Văn Cường", phone: "0923456789", email: "levancuong@email.com" },
  { name: "Phạm Thị Dung", phone: "0934567890", email: "phamthidung@email.com" },
  { name: "Hoàng Văn Em", phone: "0945678901", email: "hoangvanem@email.com" }
];

let editingIndex = null;

const form = document.getElementById("contact-form");
const tbody = document.getElementById("contact-tbody");
const btnSubmit = document.querySelector(".btn-add");
function renderTable() {
  tbody.innerHTML = "";

  contacts.forEach((contact, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${contact.name}</td>
      <td>${contact.phone}</td>
      <td>${contact.email}</td>
      <td>
        <div class="action-buttons">
          <button onclick="editContact(${index})">Sửa</button>
          <button onclick="deleteContact(${index})">Xóa</button>
        </div>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

function validateContact(name, phone, email) {
  if (!name) {
    alert("Họ tên không được để trống!");
    return false;
  }

  if (name.length < 2) {
    alert("Họ tên phải có ít nhất 2 ký tự!");
    return false;
  }

  const nameRegex = /^[a-zA-ZÀ-ỹ\s]+$/;
  if (!nameRegex.test(name)) {
    alert("Họ tên không được chứa số hoặc ký tự đặc biệt!");
    return false;
  }

  if (!phone) {
    alert("Số điện thoại không được để trống!");
    return false;
  }

  const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
  if (!phoneRegex.test(phone)) {
    alert("Số điện thoại không hợp lệ!");
    return false;
  }

  if (!email) {
    alert("Email không được để trống!");
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Email không hợp lệ!");
    return false;
  }

  if (editingIndex === null) {
    const isExist = contacts.some(
      (c) => c.email.toLowerCase() === email.toLowerCase()
    );
    if (isExist) {
      alert("Email đã tồn tại!");
      return false;
    }
  }

  return true;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("contact-name").value.trim();
  const phone = document.getElementById("contact-phone").value.trim();
  const email = document.getElementById("contact-email").value.trim();

  if (!validateContact(name, phone, email)) return;

  if (editingIndex === null) {
    contacts.push({ name, phone, email });
    alert("Thêm liên hệ thành công!");
  } else {
    contacts[editingIndex] = { name, phone, email };
    editingIndex = null;
    btnSubmit.textContent = "Thêm";
    alert("Cập nhật liên hệ thành công!");
  }

  form.reset();
  renderTable();
});

function editContact(index) {
  const contact = contacts[index];

  document.getElementById("contact-name").value = contact.name;
  document.getElementById("contact-phone").value = contact.phone;
  document.getElementById("contact-email").value = contact.email;

  editingIndex = index;
  btnSubmit.textContent = "Cập nhật";
}

function deleteContact(index) {
  if (confirm("Bạn có chắc chắn muốn xóa liên hệ này?")) {
    contacts.splice(index, 1);
    renderTable();
    alert("Xóa liên hệ thành công!");
  }
}

renderTable();