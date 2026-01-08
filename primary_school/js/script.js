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

// 生成题目函数
function generateProblems() {
    // 获取设置参数
    const problemsPerDay = parseInt(document.getElementById('problemsPerDay').value);
    const daysToGenerate = parseInt(document.getElementById('daysToGenerate').value);
    const startDate = new Date(document.getElementById('startDate').value);
    const difficulty = document.querySelector('.difficulty-btn.active').dataset.level;
    const selectedRange = document.querySelector('.range-btn.active').dataset.range;
    const numberRange = selectedRange === 'all' ? null : parseInt(selectedRange);
    
    // 获取选中的题目类型
    const selectedTypes = [];
    document.querySelectorAll('.checkbox-custom.checked').forEach(checkbox => {
        selectedTypes.push(checkbox.dataset.type);
    });

    // 如果没有选择题目类型，显示提示
    if (selectedTypes.length === 0) {
        alert('请至少选择一种题目类型');
        return;
    }

    // 清空预览区域
    const previewArea = document.getElementById('previewArea');
    previewArea.innerHTML = '';

    // 清空PDF内容区域
    const pdfContent = document.getElementById('pdfContent');
    pdfContent.innerHTML = '';

    // 为每一天生成题目
    for (let day = 0; day < daysToGenerate; day++) {
        // 计算当前日期
        const currentDate = new Date(startDate);
        currentDate.setDate(startDate.getDate() + day);
        const formattedDate = formatDate(currentDate);
        
        // 创建预览区域的日期标题
        const dayTitle = document.createElement('div');
        dayTitle.className = 'day-title';
        dayTitle.innerHTML = `<i class="fa fa-calendar mr-2 text-primary"></i>${formattedDate} 练习`;
        previewArea.appendChild(dayTitle);

        // 创建每天的PDF容器
            const dayContainer = document.createElement('div');
            dayContainer.className = 'day-container';
            dayContainer.style.minHeight = '277mm'; // A4高度减去上下边距
            dayContainer.style.padding = '10mm';
            dayContainer.style.pageBreakAfter = 'always';
        
        // 创建PDF区域的日期标题
            const pdfDayTitle = document.createElement('div');
            pdfDayTitle.className = 'text-center mb-4';
            pdfDayTitle.innerHTML = `
                <h2 class="text-xl font-bold">小学数学每日一练</h2>
                <p class="text-base mt-1">日期：${formattedDate}</p>
            `;
        dayContainer.appendChild(pdfDayTitle);

        // 创建题目容器
        const problemsContainer = document.createElement('div');
        problemsContainer.className = 'space-y-3';
        
        // 创建PDF题目容器
            const pdfProblemsContainer = document.createElement('div');
            // 根据题目数量动态调整列数（使用固定列数确保PDF排版稳定）
            let gridColsClass;
            if (problemsPerDay <= 20) {
                gridColsClass = 'grid-cols-2'; // 20题以内使用两列
            } else if (problemsPerDay <= 40) {
                gridColsClass = 'grid-cols-4'; // 21-40题使用四列
            } else {
                gridColsClass = 'grid-cols-5'; // 40题以上使用五列
            }
            pdfProblemsContainer.className = `grid ${gridColsClass} gap-2`; // 动态列数和间距

        // 创建集合用于存储已生成的题目，避免重复
        const generatedProblems = new Set();
        let problemType;
        // 生成题目
        for (let i = 0; i < problemsPerDay; i++) {
            let problem;
            let maxAttempts = 50; // 最大尝试次数，避免无限循环
            
            do {
                // 随机选择题目类型
                problemType = selectedTypes[Math.floor(Math.random() * selectedTypes.length)];
                
                // 如果选择了"所有范围"，随机选择一个范围
                let currentRange = numberRange;
                if (numberRange === null) {
                    const ranges = [10, 20, 100, 1000];
                    currentRange = ranges[Math.floor(Math.random() * ranges.length)];
                }
                
                // 根据类型生成题目
                switch (problemType) {
                    case 'addition':
                        problem = generateAdditionProblem(difficulty, currentRange);
                        break;
                    case 'subtraction':
                        problem = generateSubtractionProblem(difficulty, currentRange);
                        break;
                    case 'multiplication':
                        problem = generateMultiplicationProblem(difficulty, currentRange);
                        break;
                    case 'division':
                        problem = generateDivisionProblem(difficulty, currentRange);
                        break;
                    case 'mixed':
                        problem = generateMixedProblem(difficulty, currentRange);
                        break;
                    case 'application':
                        problem = generateApplicationProblem(difficulty, currentRange);
                        break;
                    case 'geometry':
                        problem = generateGeometryProblem(difficulty, currentRange);
                        break;
                    case 'fraction':
                        problem = generateFractionProblem(difficulty, currentRange);
                        break;
                    case 'percentage':
                        problem = generatePercentageProblem(difficulty, currentRange);
                        break;
                    case 'decimal':
                        problem = generateDecimalProblem(difficulty, currentRange);
                        break;
                    case 'time':
                        problem = generateTimeProblem(difficulty);
                        break;
                    case 'money':
                        problem = generateMoneyProblem(difficulty, currentRange);
                        break;
                }
                
                maxAttempts--;
            } while (generatedProblems.has(problem) && maxAttempts > 0);
            
            // 将生成的题目添加到集合中
            generatedProblems.add(problem);

            // 创建预览题目元素
            const problemElement = document.createElement('div');
            problemElement.className = 'math-problem';
            problemElement.innerHTML = `
                <span class="problem-number">${i + 1}.</span>
                <span class="problem-content">${problem}</span>
                <span class="answer-blank"></span>
            `;
            problemsContainer.appendChild(problemElement);

            // 创建PDF题目元素
        const pdfProblemElement = document.createElement('div');
        // 如果是应用题，使用特殊布局
        if (problemType === 'application') {
            pdfProblemElement.className = 'mb-3 text-sm col-span-full'; // 应用题占据整行
            pdfProblemElement.innerHTML = `
                <span class="font-bold w-6">${i + 1}.</span>
                <span class="flex-1">${problem}</span>
                <div class="mt-2 ml-6">
                    <span class="inline-block w-16 h-0.5 bg-gray-400"></span>
                </div>
            `;
        } else {
            // 处理普通计算题，将等号和下划线合并在同一个span中
            const problemWithoutEqual = problem.replace(/=\s*$/, ''); // 移除等号
            pdfProblemElement.className = 'flex items-center mb-1 text-sm'; // 使用items-center确保垂直对齐
            pdfProblemElement.innerHTML = `
            <span class="font-bold w-6">${i + 1}.</span>
            <span class="flex-1 flex-wrap">${problemWithoutEqual}</span>
            <span class="inline-block flex items-center">=<span class="inline-block w-12 h-0.5 bg-gray-400 ml-0.5 align-bottom"></span></span>
        `;
        }
        pdfProblemsContainer.appendChild(pdfProblemElement);
        }

        // 添加题目到预览区域
        previewArea.appendChild(problemsContainer);

        // 添加题目到PDF区域
            dayContainer.appendChild(pdfProblemsContainer);
        pdfContent.appendChild(dayContainer);

        // 如果不是最后一天，添加分页符
        if (day < daysToGenerate - 1) {
            const pageBreak = document.createElement('div');
            pageBreak.className = 'page-break';
            previewArea.appendChild(pageBreak);
        }
    }

    // 显示完成提示
    showNotification('题目生成成功！');
}

// 格式化日期
function formatDate(date) {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${year}年${month}月${day}日`;
}

// 生成加法题目
function generateAdditionProblem(difficulty, numberRange) {
    let num1, num2;
    
    // 根据数字范围和难度生成数字
    switch (numberRange) {
        case 10:
            num1 = Math.floor(Math.random() * 10) + 1;
            num2 = Math.floor(Math.random() * (10 - num1)) + 1;
            break;
        case 20:
            if (difficulty === 'easy') {
                // 简单难度：两个数都在20以内，和不超过20
                num1 = Math.floor(Math.random() * 20) + 1;
                num2 = Math.floor(Math.random() * (20 - num1 + 1)) + 1;
            } else {
                num1 = Math.floor(Math.random() * 20) + 1;
                num2 = Math.floor(Math.random() * 20) + 1;
            }
            break;
        case 100:
            if (difficulty === 'easy') {
                num1 = Math.floor(Math.random() * 50) + 1;
                num2 = Math.floor(Math.random() * 50) + 1;
            } else if (difficulty === 'medium') {
                num1 = Math.floor(Math.random() * 100) + 1;
                num2 = Math.floor(Math.random() * 100) + 1;
            } else {
                num1 = Math.floor(Math.random() * 900) + 100;
                num2 = Math.floor(Math.random() * 900) + 100;
            }
            break;
        case 1000:
            if (difficulty === 'easy') {
                num1 = Math.floor(Math.random() * 500) + 1;
                num2 = Math.floor(Math.random() * 500) + 1;
            } else if (difficulty === 'medium') {
                num1 = Math.floor(Math.random() * 1000) + 1;
                num2 = Math.floor(Math.random() * 1000) + 1;
            } else {
                num1 = Math.floor(Math.random() * 9000) + 1000;
                num2 = Math.floor(Math.random() * 9000) + 1000;
            }
            break;
    }
    
    return `${num1} + ${num2} = `;
}

// 生成减法题目
function generateSubtractionProblem(difficulty, numberRange) {
    let num1, num2;
    
    // 根据数字范围和难度生成数字
    switch (numberRange) {
        case 10:
            num1 = Math.floor(Math.random() * 10) + 1;
            num2 = Math.floor(Math.random() * num1) + 1;
            break;
        case 20:
            if (difficulty === 'easy') {
                // 简单难度：被减数在20以内，差不超过10
                num1 = Math.floor(Math.random() * 20) + 1;
                num2 = Math.floor(Math.random() * Math.min(num1, 10)) + 1;
            } else {
                num1 = Math.floor(Math.random() * 20) + 1;
                num2 = Math.floor(Math.random() * num1) + 1;
            }
            break;
        case 100:
            if (difficulty === 'easy') {
                num1 = Math.floor(Math.random() * 50) + 1;
                num2 = Math.floor(Math.random() * num1) + 1;
            } else if (difficulty === 'medium') {
                num1 = Math.floor(Math.random() * 100) + 1;
                num2 = Math.floor(Math.random() * num1) + 1;
            } else {
                num1 = Math.floor(Math.random() * 900) + 100;
                num2 = Math.floor(Math.random() * num1) + 1;
            }
            break;
        case 1000:
            if (difficulty === 'easy') {
                num1 = Math.floor(Math.random() * 500) + 1;
                num2 = Math.floor(Math.random() * num1) + 1;
            } else if (difficulty === 'medium') {
                num1 = Math.floor(Math.random() * 1000) + 1;
                num2 = Math.floor(Math.random() * num1) + 1;
            } else {
                num1 = Math.floor(Math.random() * 9000) + 1000;
                num2 = Math.floor(Math.random() * num1) + 1;
            }
            break;
    }
    
    return `${num1} - ${num2} = `;
}

// 生成乘法题目
function generateMultiplicationProblem(difficulty, numberRange) {
    let num1, num2;
    
    // 根据数字范围和难度生成数字
    switch (numberRange) {
        case 10:
            // 10以内：表内乘法
            num1 = Math.floor(Math.random() * 9) + 1;
            num2 = Math.floor(Math.random() * 9) + 1;
            break;
        case 20:
            if (difficulty === 'easy') {
                // 简单：一位数乘一位数或一位数乘10-20之间的数
                num1 = Math.floor(Math.random() * 9) + 1;
                num2 = Math.floor(Math.random() * 20) + 1;
            } else {
                // 中等/困难：一位数乘两位数
                num1 = Math.floor(Math.random() * 9) + 1;
                num2 = Math.floor(Math.random() * 20) + 1;
            }
            break;
        case 100:
            if (difficulty === 'easy') {
                // 简单：一位数乘两位数
                num1 = Math.floor(Math.random() * 9) + 1;
                num2 = Math.floor(Math.random() * 20) + 1;
            } else if (difficulty === 'medium') {
                // 中等：两位数乘一位数
                num1 = Math.floor(Math.random() * 90) + 10;
                num2 = Math.floor(Math.random() * 9) + 1;
            } else {
                // 困难：两位数乘两位数
                num1 = Math.floor(Math.random() * 90) + 10;
                num2 = Math.floor(Math.random() * 90) + 10;
            }
            break;
        case 1000:
            if (difficulty === 'easy') {
                // 简单：一位数乘三位数
                num1 = Math.floor(Math.random() * 9) + 1;
                num2 = Math.floor(Math.random() * 900) + 100;
            } else if (difficulty === 'medium') {
                // 中等：两位数乘两位数或两位数乘三位数
                num1 = Math.floor(Math.random() * 90) + 10;
                num2 = Math.floor(Math.random() * 900) + 100;
            } else {
                // 困难：三位数乘两位数
                num1 = Math.floor(Math.random() * 900) + 100;
                num2 = Math.floor(Math.random() * 90) + 10;
            }
            break;
    }
    
    return `${num1} × ${num2} = `;
}

// 生成除法题目
function generateDivisionProblem(difficulty, numberRange) {
    let num1, num2;
    
    // 根据数字范围和难度生成数字（确保能整除）
    switch (numberRange) {
        case 10:
            // 10以内：表内除法
            num2 = Math.floor(Math.random() * 9) + 1;
            num1 = num2 * (Math.floor(Math.random() * 9) + 1);
            break;
        case 20:
            if (difficulty === 'easy') {
                // 简单：除数为一位数，商为一位数
                num2 = Math.floor(Math.random() * 9) + 1;
                num1 = num2 * (Math.floor(Math.random() * 9) + 1);
            } else {
                // 中等/困难：除数为一位数，商为一位数或两位数
                num2 = Math.floor(Math.random() * 9) + 1;
                num1 = num2 * (Math.floor(Math.random() * 20) + 1);
            }
            break;
        case 100:
            if (difficulty === 'easy') {
                // 简单：除数为一位数
                num2 = Math.floor(Math.random() * 9) + 1;
                num1 = num2 * (Math.floor(Math.random() * 90) + 10);
            } else if (difficulty === 'medium') {
                // 中等：除数为一位数或两位数
                num2 = Math.floor(Math.random() * 50) + 1;
                num1 = num2 * (Math.floor(Math.random() * 100) + 1);
            } else {
                // 困难：除数为两位数
                num2 = Math.floor(Math.random() * 50) + 10;
                num1 = num2 * (Math.floor(Math.random() * 1000) + 1);
            }
            break;
        case 1000:
            if (difficulty === 'easy') {
                // 简单：除数为一位数或两位数
                num2 = Math.floor(Math.random() * 90) + 1;
                num1 = num2 * (Math.floor(Math.random() * 900) + 100);
            } else if (difficulty === 'medium') {
                // 中等：除数为两位数或三位数
                num2 = Math.floor(Math.random() * 500) + 1;
                num1 = num2 * (Math.floor(Math.random() * 1000) + 1);
            } else {
                // 困难：除数为两位数或三位数
                num2 = Math.floor(Math.random() * 500) + 10;
                num1 = num2 * (Math.floor(Math.random() * 10000) + 1);
            }
            break;
    }
    
    return `${num1} ÷ ${num2} = `;
}

// 生成混合运算题目
function generateMixedProblem(difficulty, numberRange) {
    // 简单混合运算：只有加减或只有乘除
    // 中等混合运算：加减乘除混合，无括号
    // 困难混合运算：包含括号的混合运算
    
    const operations = ['+', '-', '×', '÷'];
    let problem = '';
    
    switch (difficulty) {
        case 'easy':
            // 简单：两个运算，同类型
            const operationType = Math.random() > 0.5 ? 'arith' : 'multiply';
            let op1, op2;
            
            if (operationType === 'arith') {
                op1 = Math.random() > 0.5 ? '+' : '-';
                op2 = Math.random() > 0.5 ? '+' : '-';
            } else {
                op1 = Math.random() > 0.5 ? '×' : '÷';
                op2 = Math.random() > 0.5 ? '×' : '÷';
            }
            
            let num1, num2, num3;
            if (numberRange <= 20) {
                num1 = Math.floor(Math.random() * numberRange) + 1;
                num2 = Math.floor(Math.random() * numberRange) + 1;
                num3 = Math.floor(Math.random() * numberRange) + 1;
            } else {
                num1 = Math.floor(Math.random() * 50) + 1;
                num2 = Math.floor(Math.random() * 50) + 1;
                num3 = Math.floor(Math.random() * 50) + 1;
            }
            
            problem = `${num1} ${op1} ${num2} ${op2} ${num3} = `;
            break;
            
        case 'medium':
            // 中等：三个运算，混合类型
            const nums = [];
            for (let i = 0; i < 4; i++) {
                nums.push(Math.floor(Math.random() * 50) + 1);
            }
            
            problem = `${nums[0]} ${operations[Math.floor(Math.random() * 4)]} ${nums[1]} ${operations[Math.floor(Math.random() * 4)]} ${nums[2]} ${operations[Math.floor(Math.random() * 4)]} ${nums[3]} = `;
            break;
            
        case 'hard':
            // 困难：包含括号的混合运算
            const numA = Math.floor(Math.random() * 50) + 1;
            const numB = Math.floor(Math.random() * 50) + 1;
            const numC = Math.floor(Math.random() * 50) + 1;
            const numD = Math.floor(Math.random() * 50) + 1;
            
            problem = `(${numA} ${operations[Math.floor(Math.random() * 2)]} ${numB}) ${operations[Math.floor(Math.random() * 2) + 2]} (${numC} ${operations[Math.floor(Math.random() * 2)]} ${numD}) = `;
            break;
    }
    
    return problem;
}

// 生成应用题
function generateApplicationProblem(difficulty, numberRange) {
    const problems = [];
    
    // 根据难度生成应用题
    switch (difficulty) {
        case 'easy':
            problems.push(
                '小明有3个苹果，小红有5个苹果，他们一共有多少个苹果？',
                '妈妈买了8个香蕉，吃了2个，还剩多少个？',
                '教室里有6张桌子，每张桌子坐2个小朋友，一共可以坐多少个小朋友？',
                '一本书有12页，小明每天看3页，几天可以看完？'
            );
            break;
        case 'medium':
            problems.push(
                '超市里每千克苹果8元，妈妈买了3千克，一共需要多少钱？',
                '小明从家到学校要走15分钟，他每天早上7:30出发，什么时候能到学校？',
                '学校组织植树活动，每个同学种2棵树，30个同学一共可以种多少棵树？',
                '小红有50元零花钱，买了一本28元的书和一支15元的笔，还剩多少钱？'
            );
            break;
        case 'hard':
            problems.push(
                '一辆汽车每小时行驶60千米，从A地到B地需要3小时30分钟，A地到B地的距离是多少千米？',
                '超市里的牛奶原价每盒5元，现在打八折，买4盒需要多少钱？',
                '小明期末考试语文、数学、英语的平均分是92分，其中语文90分，数学95分，英语多少分？',
                '一个长方形的周长是24厘米，长是8厘米，宽是多少厘米？面积是多少平方厘米？'
            );
            break;
    }
    
    return problems[Math.floor(Math.random() * problems.length)];
}

// 生成几何题
function generateGeometryProblem(difficulty, numberRange) {
    const problems = [];
    
    // 根据难度生成几何题
    switch (difficulty) {
        case 'easy':
            problems.push(
                '一个正方形的边长是3厘米，它的周长是多少厘米？',
                '一个长方形的长是5厘米，宽是3厘米，它的面积是多少平方厘米？',
                '一个圆的直径是6厘米，它的半径是多少厘米？',
                '一个三角形有几条边？几个角？'
            );
            break;
        case 'medium':
            problems.push(
                '一个正方形的面积是25平方厘米，它的边长是多少厘米？周长是多少厘米？',
                '一个长方形的周长是18厘米，长是6厘米，宽是多少厘米？面积是多少平方厘米？',
                '一个圆的半径是5厘米，它的直径是多少厘米？周长是多少厘米？',
                '一个长方体的长是4厘米，宽是3厘米，高是2厘米，它的体积是多少立方厘米？'
            );
            break;
        case 'hard':
            problems.push(
                '一个正方形的周长是20厘米，它的面积是多少平方厘米？',
                '一个圆的周长是18.84厘米，它的半径是多少厘米？面积是多少平方厘米？',
                '一个长方体的体积是24立方厘米，长是4厘米，宽是3厘米，高是多少厘米？',
                '一个梯形的上底是3厘米，下底是5厘米，高是4厘米，它的面积是多少平方厘米？'
            );
            break;
    }
    
    return problems[Math.floor(Math.random() * problems.length)];
}

// 生成分数题
function generateFractionProblem(difficulty, numberRange) {
    const problems = [];
    
    // 根据难度生成分数题
    switch (difficulty) {
        case 'easy':
            problems.push(
                '1/2 + 1/2 = ',
                '3/4 - 1/4 = ',
                '1/3 + 1/3 = ',
                '5/6 - 3/6 = '
            );
            break;
        case 'medium':
            problems.push(
                '1/2 + 1/4 = ',
                '3/5 - 1/10 = ',
                '2/3 × 3/4 = ',
                '1/4 ÷ 1/2 = '
            );
            break;
        case 'hard':
            problems.push(
                '2/3 + 1/4 = ',
                '5/6 - 2/3 = ',
                '3/4 × 4/5 = ',
                '2/3 ÷ 4/5 = '
            );
            break;
    }
    
    return problems[Math.floor(Math.random() * problems.length)];
}

// 生成百分比题
function generatePercentageProblem(difficulty, numberRange) {
    const problems = [];
    
    // 根据难度生成百分比题
    switch (difficulty) {
        case 'easy':
            problems.push(
                '10的50%是多少？',
                '20的25%是多少？',
                '30的10%是多少？',
                '40的5%是多少？'
            );
            break;
        case 'medium':
            problems.push(
                '50的60%是多少？',
                '80的25%是多少？',
                '120的30%是多少？',
                '200的15%是多少？'
            );
            break;
        case 'hard':
            problems.push(
                '45的60%是多少？',
                '75的80%是多少？',
                '125的40%是多少？',
                '150的65%是多少？',
                '250的35%是多少？'
            );
            break;
    }
    
    return problems[Math.floor(Math.random() * problems.length)];
}

// 生成小数题目
function generateDecimalProblem(difficulty, numberRange) {
    const problems = [];
    
    // 根据难度生成小数题
    switch (difficulty) {
        case 'easy':
            problems.push(
                '0.1 + 0.2 = ',
                '0.5 - 0.3 = ',
                '0.4 + 0.3 = ',
                '0.9 - 0.5 = ',
                '0.2 + 0.7 = '
            );
            break;
        case 'medium':
            problems.push(
                '1.5 + 2.3 = ',
                '3.7 - 1.2 = ',
                '0.25 + 0.5 = ',
                '2.5 - 1.75 = ',
                '3.2 + 1.8 = '
            );
            break;
        case 'hard':
            problems.push(
                '2.5 × 0.4 = ',
                '1.25 × 0.8 = ',
                '3.6 ÷ 0.6 = ',
                '4.8 ÷ 0.4 = ',
                '2.25 × 0.6 = '
            );
            break;
    }
    
    return problems[Math.floor(Math.random() * problems.length)];
}

// 生成时间题目
function generateTimeProblem(difficulty) {
    const problems = [];
    
    // 根据难度生成时间题
    switch (difficulty) {
        case 'easy':
            problems.push(
                '现在是3点，过2小时是几点？',
                '现在是5点，过3小时是几点？',
                '现在是8点，1小时前是几点？',
                '现在是10点，2小时前是几点？'
            );
            break;
        case 'medium':
            problems.push(
                '现在是2:30，过30分钟是几点？',
                '现在是4:45，过15分钟是几点？',
                '现在是7:15，过45分钟是几点？',
                '现在是9:20，过40分钟是几点？'
            );
            break;
        case 'hard':
            problems.push(
                '现在是3:45，过1小时30分钟是几点？',
                '现在是5:30，过2小时15分钟是几点？',
                '现在是8:20，过1小时40分钟是几点？',
                '现在是10:15，过2小时30分钟是几点？'
            );
            break;
    }
    
    return problems[Math.floor(Math.random() * problems.length)];
}

// 生成货币题目
function generateMoneyProblem(difficulty, numberRange) {
    const problems = [];
    
    // 根据难度生成货币题
    switch (difficulty) {
        case 'easy':
            problems.push(
                '小明有5元钱，买文具用了2元，还剩多少钱？',
                '小红有10元钱，买零食花了3元，还剩多少钱？',
                '妈妈给了小明8元零花钱，他买了一个4元的玩具，还剩多少钱？'
            );
            break;
        case 'medium':
            problems.push(
                '小明有20元钱，买文具用了8元5角，还剩多少钱？',
                '小红买了一本12元的书和一支3元5角的笔，一共花了多少钱？',
                '妈妈给了小明30元零花钱，他买零食花了15元8角，还剩多少钱？'
            );
            break;
        case 'hard':
            problems.push(
                '小明有50元钱，买了一个25元5角的书包，一本12元8角的书，还剩多少钱？',
                '小红买了3支钢笔，每支8元5角，一共花了多少钱？',
                '妈妈给了小明100元零花钱，他买了一个45元的玩具，一本28元5角的书，还剩多少钱？'
            );
            break;
    }
    
    return problems[Math.floor(Math.random() * problems.length)];
}

// 下载PDF函数
function downloadPDF() {
    // 检查是否已生成题目
    if (document.getElementById('previewArea').innerHTML.includes('请设置参数并点击"生成题目"按钮')) {
        alert('请先生成题目再下载PDF');
        return;
    }

    // 显示加载提示
    showNotification('正在生成PDF，请稍候...', 'loading');

    try {
        // 方案2：使用html2canvas和jsPDF（优先使用，更好的中文支持和排版）
        generatePDFWithHtml2Canvas();
    } catch (error) {
        console.error('方案2失败，尝试方案1:', error);
        try {
            // 方案1：直接使用jsPDF生成PDF（作为备选）
            generatePDFWithJsPDF();
        } catch (error) {
            console.error('方案1也失败:', error);
            hideNotification();
            showNotification('生成PDF失败，请重试或尝试简化题目数量', 'error');
        }
    }
}

// 方案1：直接使用jsPDF生成PDF
function generatePDFWithJsPDF() {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    // 获取所有天数的内容
    const daySections = document.querySelectorAll('#pdfContent > div.text-center.mb-6');
    let yPosition = 20; // 起始Y位置
    
    // 设置字体 - 确保支持中文
    pdf.setFont('helvetica');
    pdf.setFontSize(12);
    
    // 遍历每天的内容
    for (let i = 0; i < daySections.length; i++) {
        const dayTitle = daySections[i];
        const problemsContainer = dayTitle.nextElementSibling;
        
        // 添加标题
        const titleText = dayTitle.querySelector('h2').textContent;
        const dateText = dayTitle.querySelector('p').textContent;
        
        pdf.setFontSize(16);
        pdf.setFont(undefined, 'bold');
        pdf.text(titleText, 105, yPosition, { align: 'center' });
        yPosition += 8;
        
        pdf.setFontSize(12);
        pdf.setFont(undefined, 'normal');
        pdf.text(dateText, 105, yPosition, { align: 'center' });
        yPosition += 15;
        
        // 添加题目
        const problems = problemsContainer.querySelectorAll('div');
        pdf.setFontSize(11);
        
        for (let j = 0; j < problems.length; j++) {
            const problemText = problems[j].textContent.trim();
            
            // 检查是否需要新页面
            if (yPosition > 270) {
                pdf.addPage();
                yPosition = 20;
            }
            
            // 添加题目文本
            pdf.text(problemText, 20, yPosition);
            yPosition += 8;
        }
        
        // 如果不是最后一天，添加新页面
        if (i < daySections.length - 1) {
            pdf.addPage();
            yPosition = 20;
        }
    }
    
    // 下载PDF
    pdf.save('小学数学每日一练.pdf');
    
    // 隐藏加载提示
    hideNotification();
    showNotification('PDF下载成功！');
}

// 方案2：使用html2canvas和jsPDF
function generatePDFWithHtml2Canvas() {
    // 临时显示PDF内容区域以便html2canvas捕获
    const pdfContent = document.getElementById('pdfContent');
    const originalDisplay = pdfContent.style.display;
    pdfContent.style.display = 'block';
    pdfContent.style.position = 'absolute';
    pdfContent.style.left = '-9999px';
    pdfContent.style.top = '-9999px';
    pdfContent.style.width = '210mm';
    
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    // 获取所有每天的容器
    const dayContainers = document.querySelectorAll('.day-container');
    let promises = [];
    
    // 为每个天容器创建canvas
    dayContainers.forEach((container, index) => {
        const promise = html2canvas(container, {
            scale: 1.5, // 降低分辨率以提高性能
            useCORS: true,
            logging: true,
            allowTaint: true,
            backgroundColor: '#ffffff'
        }).then(canvas => {
            // 获取canvas尺寸
            const imgWidth = 210; // A4宽度
            const pageHeight = 297; // A4高度
            const imgHeight = canvas.height * imgWidth / canvas.width;
            
            // 如果不是第一页，添加新页面
            if (index > 0) {
                pdf.addPage();
            }
            
            // 添加图片到PDF
            pdf.addImage(
                canvas.toDataURL('image/png'), 
                'PNG', 
                0, 
                0, 
                imgWidth, 
                imgHeight
            );
        });
        
        promises.push(promise);
    });
    
    // 当所有canvas都处理完成后，保存PDF
    Promise.all(promises).then(() => {
        // 恢复PDF内容区域的原始样式
        pdfContent.style.display = originalDisplay;
        pdfContent.style.position = '';
        pdfContent.style.left = '';
        pdfContent.style.top = '';
        
        try {
            // 下载PDF
            pdf.save('小学数学每日一练.pdf');
            
            // 隐藏加载提示
            hideNotification();
            showNotification('PDF下载成功！');
        } catch (error) {
            console.error('PDF创建失败:', error);
            hideNotification();
            showNotification('生成PDF失败，请重试', 'error');
        }
    }).catch(error => {
        // 恢复PDF内容区域的原始样式
        pdfContent.style.display = originalDisplay;
        pdfContent.style.position = '';
        pdfContent.style.left = '';
        pdfContent.style.top = '';
        
        console.error('html2canvas处理失败:', error);
        hideNotification();
        showNotification('生成PDF失败，请重试', 'error');
    });
}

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