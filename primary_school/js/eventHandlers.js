// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 设置默认日期为今天
    const today = new Date();
    const formattedDate = today.toISOString().split('T')[0];
    document.getElementById('startDate').value = formattedDate;

    // 初始化滑块值显示
    document.getElementById('problemsPerDayValue').textContent = document.getElementById('problemsPerDay').value;
    document.getElementById('daysToGenerateValue').textContent = document.getElementById('daysToGenerate').value;

    // 监听滑块值变化
    document.getElementById('problemsPerDay').addEventListener('input', function() {
        document.getElementById('problemsPerDayValue').textContent = this.value;
    });

    document.getElementById('daysToGenerate').addEventListener('input', function() {
        document.getElementById('daysToGenerateValue').textContent = this.value;
    });

    // 数字范围按钮点击事件
    const rangeBtns = document.querySelectorAll('.range-btn');
    rangeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 移除所有按钮的active状态
            rangeBtns.forEach(b => {
                b.classList.remove('active', 'bg-primary', 'text-white', 'border-primary');
                b.classList.add('border-gray-300', 'text-gray-700');
            });
            
            // 添加当前按钮的active状态
            this.classList.add('active', 'bg-primary', 'text-white', 'border-primary');
            this.classList.remove('border-gray-300', 'text-gray-700');
        });
    });

    // 难度按钮点击事件
    const difficultyBtns = document.querySelectorAll('.difficulty-btn');
    difficultyBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 移除所有按钮的active状态
            difficultyBtns.forEach(b => {
                b.classList.remove('active', 'bg-primary', 'text-white', 'border-primary');
                b.classList.add('border-gray-300', 'text-gray-700');
            });
            
            // 添加当前按钮的active状态
            this.classList.add('active', 'bg-primary', 'text-white', 'border-primary');
            this.classList.remove('border-gray-300', 'text-gray-700');
        });
    });

    // 设置默认选中20以内和中等难度
    rangeBtns[1].click();
    difficultyBtns[1].click();

    // 复选框点击事件
    const checkboxes = document.querySelectorAll('.checkbox-custom');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('click', function() {
            this.classList.toggle('checked');
            const checkIcon = this.querySelector('i');
            if (this.classList.contains('checked')) {
                checkIcon.classList.remove('hidden');
            } else {
                checkIcon.classList.add('hidden');
            }
        });
    });

    // 生成题目按钮点击事件
    document.getElementById('generateBtn').addEventListener('click', generateProblems);

    // 下载PDF按钮点击事件
    document.getElementById('downloadPdfBtn').addEventListener('click', downloadPDF);
});
