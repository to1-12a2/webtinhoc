// ----------------------
// Đăng nhập
// ----------------------
const loginBtn = document.getElementById("login-btn");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginSection = document.getElementById("login-section");
const wall = document.getElementById("wall");

// Memory Wall elements
const mediaInput = document.getElementById("media-input");
const captionInput = document.getElementById("caption-input");
const anonymousCheck = document.getElementById("anonymous-check");
const openDateInput = document.getElementById("open-date");
const uploadBtn = document.getElementById("upload-btn");
const feed = document.getElementById("feed");

// Tài khoản theo yêu cầu
// Tạo 44 tài khoản tự động
const ACCOUNTS = {};
for (let i = 1; i <= 44; i++) {
    ACCOUNTS["12a2" + i] = "12a2no.1";
}

// Sự kiện nút đăng nhập
loginBtn.addEventListener("click", () => {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // Kiểm tra tài khoản
    if (ACCOUNTS[username] && ACCOUNTS[username] === password) {
        alert("Đăng nhập thành công!");
        loginSection.style.display = "none";
        wall.style.display = "block";
    } else {
        alert("Sai tên đăng nhập hoặc mật khẩu!");
    }
});


// ----------------------
// Upload Memory
// ----------------------
uploadBtn.addEventListener("click", () => {
    const file = mediaInput.files[0];
    if (!file) {
        alert("Bạn chưa chọn file!");
        return;
    }

    const caption = captionInput.value.trim();
    const isAnonymous = anonymousCheck.checked;
    const openDate = openDateInput.value;

    const reader = new FileReader();
    reader.onload = function(e) {
        const feedItem = document.createElement("div");
        feedItem.classList.add("feed-item");

        let mediaElement;
        if (file.type.startsWith("image/")) {
            mediaElement = document.createElement("img");
            mediaElement.src = e.target.result;
        } else if (file.type.startsWith("video/")) {
            mediaElement = document.createElement("video");
            mediaElement.src = e.target.result;
            mediaElement.controls = true;
        } else {
            alert("File không hợp lệ!");
            return;
        }

        feedItem.appendChild(mediaElement);

        if (caption) {
            const captionEl = document.createElement("p");
            captionEl.textContent = caption;
            feedItem.appendChild(captionEl);
        }

        const infoEl = document.createElement("small");
        let infoText = isAnonymous ? "Người gửi: Ẩn danh" : `Người gửi: ${usernameInput.value}`;
        feedItem.dataset.openDate = openDate; // lưu ngày mở

        if (openDate) {
            const today = new Date();
            const openDateObj = new Date(openDate);
            if (openDateObj > today) {
                infoText += ` | Time Capsule: sẽ mở vào ${openDate}`;
                feedItem.style.display = "none"; // ẩn bài trước ngày mở
            }
        }
        infoEl.textContent = infoText;
        feedItem.appendChild(infoEl);

        feed.prepend(feedItem);

        // Reset form
        mediaInput.value = "";
        captionInput.value = "";
        openDateInput.value = "";
        anonymousCheck.checked = true;
    };

    reader.readAsDataURL(file);
});

// ----------------------
// Kiểm tra Time Capsule
// ----------------------
setInterval(() => {
    const items = document.querySelectorAll(".feed-item");
    const now = new Date();
    items.forEach(item => {
        const openDate = item.dataset.openDate;
        if (openDate) {
            const openDateObj = new Date(openDate);
            if (openDateObj <= now && item.style.display === "none") {
                item.style.display = "block";
            }
        }
    });
}, 60000); // kiểm tra mỗi 60 giây
