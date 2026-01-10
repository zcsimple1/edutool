// 显示通知函数
function showNotification(message, type = 'success') {
    // 检查是否已存在通知，如有则移除
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = 'notification fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 transition-all duration-300 transform translate-y-0 opacity-100';
    
    // 根据类型设置样式
    if (type === 'success') {
        notification.classList.add('bg-green-500', 'text-white');
        notification.innerHTML = `<i class="fa fa-check-circle mr-2"></i>${message}`;
    } else if (type === 'error') {
        notification.classList.add('bg-red-500', 'text-white');
        notification.innerHTML = `<i class="fa fa-exclamation-circle mr-2"></i>${message}`;
    } else if (type === 'loading') {
        notification.classList.add('bg-blue-500', 'text-white');
        notification.innerHTML = `<i class="fa fa-spinner fa-spin mr-2"></i>${message}`;
    }
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 如果不是加载类型，3秒后自动隐藏
    if (type !== 'loading') {
        setTimeout(() => {
            hideNotification();
        }, 3000);
    }
}

// 隐藏通知函数
function hideNotification() {
    const notification = document.querySelector('.notification');
    if (notification) {
        notification.classList.add('opacity-0', 'translate-y-10');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }
}
