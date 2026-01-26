// 生成题目主函数
function generateProblems() {
    // 获取用户选择的参数
    const problemsPerDay = parseInt(document.getElementById('problemsPerDay').value);
    const daysToGenerate = parseInt(document.getElementById('daysToGenerate').value);
    const startDate = new Date(document.getElementById('startDate').value);
    const selectedDifficulty = document.querySelector('.difficulty-btn.active').dataset.level;
    const selectedRangeElement = document.querySelector('.range-btn.active');
    let selectedRange = selectedRangeElement.dataset.range;
    
    // 如果选择的是"所有范围"，将其转换为合适的数值
    if (selectedRange === 'all') {
        selectedRange = 1000; // 默认使用1000以内的数字
    } else {
        selectedRange = parseInt(selectedRange);
    }
    
    // 获取选中的题目类型
    const selectedTypes = [];
    document.querySelectorAll('.checkbox-custom.checked').forEach(checkbox => {
        selectedTypes.push(checkbox.dataset.type);
    });
    
    // 如果没有选择题目类型，默认选择全部
    if (selectedTypes.length === 0) {
        selectedTypes.push('addition', 'subtraction', 'multiplication', 'division', 'mixed', 'application', 'geometry', 'fraction', 'percentage', 'decimal', 'time', 'money');
    }
    
    // 清空预览区域
    const previewArea = document.getElementById('previewArea');
    const pdfContent = document.getElementById('pdfContent');
    previewArea.innerHTML = '';
    pdfContent.innerHTML = '';
    
    // 为每一天生成题目
    for (let day = 0; day < daysToGenerate; day++) {
        // 计算当天日期
        const currentDate = new Date(startDate);
        currentDate.setDate(currentDate.getDate() + day);
        
        // 使用简单的数字日期格式，避免中文字符格式问题
        const year = currentDate.getFullYear();
        const month = String(currentDate.getMonth() + 1).padStart(2, '0');
        const date = String(currentDate.getDate()).padStart(2, '0');
        const formattedDate = `${year}-${month}-${date}`;
        
        // 创建预览区域的日期标题
        const dayHeader = document.createElement('div');
        dayHeader.className = 'text-xl font-bold mb-4 mt-8 pb-2 border-b border-gray-300';
        dayHeader.textContent = `第${day + 1}天：${formattedDate}`;
        previewArea.appendChild(dayHeader);
        
        // 创建预览区域的题目列表
        const problemsList = document.createElement('div');
        problemsList.className = 'grid grid-cols-1 md:grid-cols-2 gap-4';
        previewArea.appendChild(problemsList);
        
        // 创建PDF区域的天容器
        const dayContainer = document.createElement('div');
        dayContainer.className = 'day-container mb-16';
        
        // 创建PDF区域的日期标题
        const pdfDayHeader = document.createElement('div');
        pdfDayHeader.className = 'text-center mb-6';
        pdfDayHeader.innerHTML = `<h2 class="text-2xl font-bold">第${day + 1}天</h2><p class="text-sm text-gray-500">${formattedDate}</p>`;
        dayContainer.appendChild(pdfDayHeader);
        
        // 根据题目数量动态调整列数
        let columns = 1;
        if (problemsPerDay > 40) {
            columns = 4; // 40题以上使用4列
        } else if (problemsPerDay > 20) {
            columns = 3; // 20-40题使用3列
        } else {
            columns = 2; // 20题以下使用2列
        }
        
        // 创建PDF区域的题目列表
        const pdfProblemsList = document.createElement('div');
        pdfProblemsList.className = `grid grid-cols-1 md:grid-cols-${columns} gap-4`;
        dayContainer.appendChild(pdfProblemsList);
        
        // 将天容器添加到PDF内容区域
        pdfContent.appendChild(dayContainer);
        
        // 计算各类题目的数量
        let fillBlankCount = 0;
        let continuousCount = 0;
        let regularCount = 0;
        
        if (selectedDifficulty === 'hard') {
            // 困难模式：计算各类题目的数量
            fillBlankCount = Math.max(1, Math.floor(problemsPerDay * 0.1)); // 10%填空题
            continuousCount = Math.max(1, Math.floor(problemsPerDay * 0.1)); // 10%连加连减题
            regularCount = problemsPerDay - fillBlankCount - continuousCount; // 其余为普通题目
        } else {
            // 非困难模式：全部为普通题目
            regularCount = problemsPerDay;
        }
        
        // 生成普通题目
        const regularProblems = [];
        for (let i = 0; i < regularCount; i++) {
            const randomTypeIndex = Math.floor(Math.random() * selectedTypes.length);
            const problemType = selectedTypes[randomTypeIndex];
            let problem;
            
            switch (problemType) {
                case 'addition':
                    problem = generateAdditionProblem(selectedDifficulty, selectedRange);
                    break;
                case 'subtraction':
                    problem = generateSubtractionProblem(selectedDifficulty, selectedRange);
                    break;
                case 'multiplication':
                    problem = generateMultiplicationProblem(selectedDifficulty, selectedRange);
                    break;
                case 'division':
                    problem = generateDivisionProblem(selectedDifficulty, selectedRange);
                    break;
                case 'mixed':
                    problem = generateMixedProblem(selectedDifficulty, selectedRange);
                    break;
                case 'application':
                    problem = generateApplicationProblem(selectedDifficulty, selectedRange);
                    break;
                case 'geometry':
                    problem = generateGeometryProblem(selectedDifficulty, selectedRange);
                    break;
                case 'fraction':
                    problem = generateFractionProblem(selectedDifficulty, selectedRange);
                    break;
                case 'percentage':
                    problem = generatePercentageProblem(selectedDifficulty, selectedRange);
                    break;
                case 'decimal':
                    problem = generateDecimalProblem(selectedDifficulty, selectedRange);
                    break;
                case 'time':
                    problem = generateTimeProblem(selectedDifficulty, selectedRange);
                    break;
                case 'money':
                    problem = generateMoneyProblem(selectedDifficulty, selectedRange);
                    break;
                default:
                    problem = generateAdditionProblem(selectedDifficulty, selectedRange);
            }
            regularProblems.push(problem);
        }
        
        // 生成填空题
        const fillBlankProblems = [];
        for (let i = 0; i < fillBlankCount; i++) {
            const problem = generateFillBlankProblem(selectedDifficulty, selectedRange);
            fillBlankProblems.push(problem);
        }
        
        // 生成连加连减题目
        const continuousProblems = [];
        for (let i = 0; i < continuousCount; i++) {
            const problem = generateContinuousProblem(selectedDifficulty, selectedRange);
            continuousProblems.push(problem);
        }
        
        // 合并题目：普通题目在前，填空题和连加连减题目在后
        const allProblems = [...regularProblems, ...fillBlankProblems, ...continuousProblems];
        
        // 遍历生成的题目
        for (let i = 0; i < allProblems.length; i++) {
            const problem = allProblems[i];
            
            // 创建预览区域的题目元素
            const problemElement = document.createElement('div');
            problemElement.className = 'flex items-center p-3 border rounded-lg bg-white';
            problemElement.innerHTML = `
                <span class="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center mr-3">${i + 1}</span>
                <span class="flex-grow">${problem}</span>
                <span class="border-b-2 border-dashed border-gray-400 w-16 ml-3"></span>
            `;
            problemsList.appendChild(problemElement);
            
            // 创建PDF区域的题目元素
            const pdfProblemElement = document.createElement('div');
            pdfProblemElement.className = 'flex items-center mb-4';
            pdfProblemElement.innerHTML = `
                <span class="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center mr-3 flex-shrink-0">${i + 1}</span>
                <span class="flex-grow">${problem}</span>
                <span class="border-b-2 border-dashed border-gray-400 w-16 ml-3"></span>
            `;
            pdfProblemsList.appendChild(pdfProblemElement);
        }
        
        // 添加日期分隔线
        if (day < daysToGenerate - 1) {
            const separator = document.createElement('hr');
            separator.className = 'my-8 border-gray-200';
            previewArea.appendChild(separator);
        }
    }
    
    // 显示下载按钮
    document.getElementById('downloadPdfBtn').classList.remove('hidden');
}