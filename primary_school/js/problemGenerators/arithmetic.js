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

// 生成填空题
function generateFillBlankProblem(difficulty, numberRange) {
    let num1, num2, num3;
    let operation = ['+', '-', '×', '÷'][Math.floor(Math.random() * 4)];
    
    // 根据数字范围和难度生成数字
    switch (numberRange) {
        case 10:
            if (operation === '+') {
                num1 = Math.floor(Math.random() * 5) + 1;
                num2 = Math.floor(Math.random() * 5) + 1;
                num3 = num1 + num2;
            } else if (operation === '-') {
                num3 = Math.floor(Math.random() * 10) + 1;
                num2 = Math.floor(Math.random() * 5) + 1;
                num1 = num3 + num2;
            } else if (operation === '×') {
                num1 = Math.floor(Math.random() * 5) + 1;
                num2 = Math.floor(Math.random() * 5) + 1;
                num3 = num1 * num2;
            } else { // ÷
                num2 = Math.floor(Math.random() * 5) + 1;
                num3 = Math.floor(Math.random() * 5) + 1;
                num1 = num2 * num3;
            }
            break;
        case 20:
            if (operation === '+') {
                num1 = Math.floor(Math.random() * 10) + 1;
                num2 = Math.floor(Math.random() * 10) + 1;
                num3 = num1 + num2;
            } else if (operation === '-') {
                num3 = Math.floor(Math.random() * 20) + 1;
                num2 = Math.floor(Math.random() * 10) + 1;
                num1 = num3 + num2;
            } else if (operation === '×') {
                num1 = Math.floor(Math.random() * 10) + 1;
                num2 = Math.floor(Math.random() * 10) + 1;
                num3 = num1 * num2;
            } else { // ÷
                num2 = Math.floor(Math.random() * 10) + 1;
                num3 = Math.floor(Math.random() * 10) + 1;
                num1 = num2 * num3;
            }
            break;
        case 100:
            if (operation === '+') {
                num1 = Math.floor(Math.random() * 50) + 1;
                num2 = Math.floor(Math.random() * 50) + 1;
                num3 = num1 + num2;
            } else if (operation === '-') {
                num3 = Math.floor(Math.random() * 100) + 1;
                num2 = Math.floor(Math.random() * 50) + 1;
                num1 = num3 + num2;
            } else if (operation === '×') {
                num1 = Math.floor(Math.random() * 10) + 1;
                num2 = Math.floor(Math.random() * 10) + 1;
                num3 = num1 * num2;
            } else { // ÷
                num2 = Math.floor(Math.random() * 10) + 1;
                num3 = Math.floor(Math.random() * 10) + 1;
                num1 = num2 * num3;
            }
            break;
        case 1000:
            if (operation === '+') {
                num1 = Math.floor(Math.random() * 500) + 1;
                num2 = Math.floor(Math.random() * 500) + 1;
                num3 = num1 + num2;
            } else if (operation === '-') {
                num3 = Math.floor(Math.random() * 1000) + 1;
                num2 = Math.floor(Math.random() * 500) + 1;
                num1 = num3 + num2;
            } else if (operation === '×') {
                num1 = Math.floor(Math.random() * 20) + 1;
                num2 = Math.floor(Math.random() * 20) + 1;
                num3 = num1 * num2;
            } else { // ÷
                num2 = Math.floor(Math.random() * 20) + 1;
                num3 = Math.floor(Math.random() * 20) + 1;
                num1 = num2 * num3;
            }
            break;
    }
    
    // 随机决定哪个位置是空白
    let blankPosition = Math.floor(Math.random() * 3);
    let problem;
    
    switch (blankPosition) {
        case 0: // 第一个数是空白
            problem = `( ) ${operation} ${num2} = ${num3}`;
            break;
        case 1: // 第二个数是空白
            problem = `${num1} ${operation} ( ) = ${num3}`;
            break;
        case 2: // 结果是空白
            problem = `${num1} ${operation} ${num2} = ( )`;
            break;
    }
    
    return problem;
}

// 生成连加连减题目
function generateContinuousProblem(difficulty, numberRange) {
    let nums = [];
    let operations = [];
    let length;
    
    // 困难模式下总是生成3个数的运算
    if (difficulty === 'hard') {
        length = 3; // 困难模式：固定3个数的连续运算
    } else {
        length = Math.floor(Math.random() * 2) + 2; // 其他模式：2-3个数的连续运算
    }
    
    // 根据数字范围和难度生成数字
    switch (numberRange) {
        case 10:
            for (let i = 0; i < length; i++) {
                nums.push(Math.floor(Math.random() * 10) + 1);
            }
            break;
        case 20:
            for (let i = 0; i < length; i++) {
                nums.push(Math.floor(Math.random() * 20) + 1);
            }
            break;
        case 100:
            if (difficulty === 'easy' || difficulty === 'medium') {
                for (let i = 0; i < length; i++) {
                    nums.push(Math.floor(Math.random() * 50) + 1);
                }
            } else {
                for (let i = 0; i < length; i++) {
                    nums.push(Math.floor(Math.random() * 100) + 1);
                }
            }
            break;
        case 1000:
            if (difficulty === 'easy') {
                for (let i = 0; i < length; i++) {
                    nums.push(Math.floor(Math.random() * 100) + 1);
                }
            } else if (difficulty === 'medium') {
                for (let i = 0; i < length; i++) {
                    nums.push(Math.floor(Math.random() * 500) + 1);
                }
            } else {
                for (let i = 0; i < length; i++) {
                    nums.push(Math.floor(Math.random() * 1000) + 1);
                }
            }
            break;
    }
    
    // 生成运算符号（只使用+和-）
    for (let i = 0; i < length - 1; i++) {
        operations.push(['+', '-'][Math.floor(Math.random() * 2)]);
    }
    
    // 构建题目
    let problem = nums[0];
    for (let i = 0; i < operations.length; i++) {
        problem += ` ${operations[i]} ${nums[i + 1]}`;
    }
    problem += ' = ';
    
    return problem;
}
