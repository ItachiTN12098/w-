const laptopList = document.getElementById("laptopList");
const productGrid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const resultText = document.getElementById("resultText");
const searchInput = document.getElementById("searchInput");
const searchForm = document.getElementById("searchForm");
const priceFilter = document.getElementById("priceFilter"); // Thêm phần tử bộ lọc giá

// Biến toàn cục để theo dõi trạng thái lọc hiện tại
let currentCategory = "all"; 

// Định dạng tiền xu sang định dạng VND
function formatPrice(price) {
  return price.toLocaleString("vi-VN") + " đ";
}

// Hàm hiển thị sản phẩm ra màn hình
function renderLaptops(data) {
  if (!laptopList) return;
  laptopList.innerHTML = "";

  if (!data || data.length === 0) {
    if (productGrid) productGrid.classList.add("hidden");
    if (emptyState) emptyState.classList.remove("hidden");
    return;
  }

  if (productGrid) productGrid.classList.remove("hidden");
  if (emptyState) emptyState.classList.add("hidden");

  data.forEach((laptop) => {
    laptopList.innerHTML += `
      <div class="product-card-wrap" style="padding: 10px; width: 100%; max-width: 290px; margin: 0 auto;">
        <div class="laptop-card" style="background:#fff; border: 1px solid #e2e8f0; border-radius:16px; padding:20px; display:flex; flex-direction:column; justify-content:space-between; height:100%; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); transition: transform 0.2s;">
          <div>
            <div style="position:relative; margin-bottom:15px; border-radius:12px; overflow:hidden; height:160px; background:#f8fafc;">
              <img src="${laptop.image}" alt="${laptop.name}" style="width:100%; height:100%; object-fit:cover;" />
              <span style="position:absolute; top:10px; left:10px; background:rgba(15,23,42,0.85); color:#fff; padding:4px 10px; border-radius:20px; font-size:11px; font-weight:600; text-transform:uppercase;">${laptop.brand}</span>
              ${laptop.discount ? `<span style="position:absolute; top:10px; right:10px; background:#ef4444; color:#fff; padding:4px 8px; border-radius:8px; font-size:11px; font-weight:700;">${laptop.discount}</span>` : ""}
            </div>
            <h3 style="font-size:16px; font-weight:700; color:#0f172a; margin-bottom:10px; line-height:1.4; min-height:44px; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">${laptop.name}</h3>
            <div style="display:flex; flex-direction:column; gap:6px; margin-bottom:15px; background:#f8fafc; padding:10px; border-radius:8px; font-size:13px; color:#475569;">
              <div><i class="fa-solid fa-microchip" style="width:18px; color:#8b5cf6;"></i> <span>${laptop.cpu}</span></div>
              <div><i class="fa-solid fa-memory" style="width:18px; color:#8b5cf6;"></i> <span>RAM ${laptop.ram}GB</span></div>
              <div><i class="fa-solid fa-hard-drive" style="width:18px; color:#8b5cf6;"></i> <span>SSD ${laptop.storage}</span></div>
              <div><i class="fa-solid fa-bolt" style="width:18px; color:#8b5cf6;"></i> <span>${laptop.gpu}</span></div>
            </div>
          </div>
          <div>
            <div style="margin-bottom:15px;">
              <div style="font-size:18px; font-weight:800; color:#6d28d9;">${formatPrice(laptop.price)}</div>
              ${laptop.oldPrice ? `<div style="font-size:13px; color:#94a3b8; text-decoration:line-through;">${formatPrice(laptop.oldPrice)}</div>` : ""}
            </div>
            <button onclick="selectToBuy(${laptop.id})" style="width:100%; background:#6d28d9; color:#fff; border:none; padding:10px; border-radius:10px; font-weight:600; font-size:14px; transition:all 0.2s; cursor:pointer;" onmouseover="this.style.background='#5b21b6'" onmouseout="this.style.background='#6d28d9'">Chọn Mua Máy này</button>
          </div>
        </div>
      </div>
    `;
  });
}

// Hàm cốt lõi kết hợp cả Lọc Danh Mục (Nhu cầu) và Khoảng Giá Tài Chính
function applyFilter() {
  let filteredResults = laptops;

  // Step 1: Lọc theo danh mục nhu cầu (nếu khác "all")
  if (currentCategory !== "all") {
    filteredResults = filteredResults.filter(laptop => laptop.category === currentCategory);
  }

  // Step 2: Lọc tiếp theo khoảng giá tiền đã chọn
  const priceValue = priceFilter ? priceFilter.value : "all";
  if (priceValue === "under-15") {
    filteredResults = filteredResults.filter(laptop => laptop.price < 15000000);
  } else if (priceValue === "15-25") {
    filteredResults = filteredResults.filter(laptop => laptop.price >= 15000000 && laptop.price <= 25000000);
  } else if (priceValue === "25-35") {
    filteredResults = filteredResults.filter(laptop => laptop.price >= 25000000 && laptop.price <= 35000000);
  } else if (priceValue === "over-35") {
    filteredResults = filteredResults.filter(laptop => laptop.price > 35000000);
  }

  // Cập nhật lại tiêu đề text trạng thái hiển thị kết quả
  if (resultText) {
    let categoryNameVi = "Tất cả sản phẩm nổi bật";
    switch (currentCategory) {
      case "gaming": categoryNameVi = "Laptop Gaming"; break;
      case "office": categoryNameVi = "Văn Phòng"; break;
      case "student": categoryNameVi = "Học Tập"; break;
      case "design": categoryNameVi = "Đồ Họa"; break;
      case "coding": categoryNameVi = "Lập Trình"; break;
    }
    resultText.innerHTML = `✨ ${categoryNameVi} (${filteredResults.length} máy tìm thấy)`;
  }

  // Đổ dữ liệu ra màn hình sau khi lọc xong
  renderLaptops(filteredResults);
}

// Hàm xử lý khi nhấn vào Danh mục/Nhu cầu
function filterByCategory(category) {
  currentCategory = category;
  applyFilter();
}

// Lắng nghe sự kiện người dùng thay đổi dropdown Mức giá tiền
if (priceFilter) {
  priceFilter.addEventListener("change", function () {
    applyFilter();
  });
}

// Sự kiện Tìm kiếm từ khóa text
if (searchForm) {
  searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const keyword = searchInput.value.trim().toLowerCase();
    if (!keyword) {
      applyFilter();
      return;
    }

    // Reset lại nhu cầu và ô chọn giá về ban đầu khi tìm kiếm bằng từ khóa tự do
    currentCategory = "all";
    if (priceFilter) priceFilter.value = "all";

    const searchResults = laptops.filter((laptop) => {
      return (
        laptop.name.toLowerCase().includes(keyword) ||
        laptop.brand.toLowerCase().includes(keyword) ||
        laptop.cpu.toLowerCase().includes(keyword) ||
        laptop.gpu.toLowerCase().includes(keyword)
      );
    });

    if (resultText) {
      resultText.innerHTML = `🔍 Kết quả tìm kiếm cho: "${searchInput.value}" (${searchResults.length} máy)`;
    }
    renderLaptops(searchResults);
    
    // ĐÃ THÊM: Tự động nhảy (cuộn trang mượt) xuống khu vực kết quả sau khi tìm kiếm
    scrollToProducts();
  });
}

// Đăng ký sự kiện click cho các thẻ nhu cầu ở trang chủ
document.querySelectorAll(".need-card").forEach((button) => {
  button.addEventListener("click", function () {
    const category = this.getAttribute("data-need");
    filterByCategory(category);
    scrollToProducts();
  });
});

// Hàm cuộn trang mượt mà xuống khu sản phẩm
function scrollToProducts() {
  const featuredSection = document.getElementById("featured");
  if (featuredSection) {
    window.scrollTo({
      top: featuredSection.offsetTop - 20,
      behavior: "smooth"
    });
  }
}

// Chức năng lưu máy đã chọn mua và chuyển tiếp sang checkout.html
function selectToBuy(id) {
  const selected = laptops.find(laptop => laptop.id === id);
  if (selected) {
    localStorage.setItem("selectedLaptop", JSON.stringify(selected));
    alert(`Bạn đã chọn chiếc máy: ${selected.name}. Hệ thống đang chuyển hướng sang trang thanh toán!`);
    window.location.href = "checkout.html";
  }
}

// Khởi chạy hiển thị toàn bộ máy khi vừa tải trang xong
document.addEventListener("DOMContentLoaded", () => {
  applyFilter();
});