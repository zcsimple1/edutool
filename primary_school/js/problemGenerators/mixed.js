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
