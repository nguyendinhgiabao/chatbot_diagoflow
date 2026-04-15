// Hàm xử lý khi người dùng nhấn nút "Gặp gỡ Lễ Tân AI"
function openChatbot() {
    const messenger = document.querySelector('df-messenger');
    if (messenger) {
        // Gửi lệnh tương tác để tự động mở Chatbot lên
        messenger.setAttribute('expand', 'true');
    }
}
