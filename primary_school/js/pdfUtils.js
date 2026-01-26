// 生成带时间戳的文件名函数
function getTimestampFilename() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${year}${month}${day}${hours}${minutes}.pdf`;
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
        // 方案1：直接使用jsPDF生成PDF（作为默认方案，更稳定）
        generatePDFWithJsPDF();
    } catch (error) {
        console.error('方案1失败，尝试方案2:', error);
        try {
            // 方案2：使用html2canvas和jsPDF（作为备选）
            generatePDFWithHtml2Canvas();
        } catch (error) {
            console.error('方案2也失败:', error);
            hideNotification();
            showNotification('生成PDF失败，请重试或尝试简化题目数量', 'error');
        }
    }
}

// 方案1：直接使用jsPDF生成PDF
function generatePDFWithJsPDF() {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    // 获取所有天数的容器
    const dayContainers = document.querySelectorAll('#pdfContent .day-container');
    
    // 设置默认字体
    pdf.setFont('helvetica');
    
    // 遍历每天的内容
    for (let i = 0; i < dayContainers.length; i++) {
        const dayContainer = dayContainers[i];
        
        // 创建新页面
        if (i > 0) {
            pdf.addPage();
        }
        
        let yPosition = 20; // 起始Y位置（减少顶部空白）
        
        // 检查是否显示标题
        const showTitleCheckbox = document.querySelector('.checkbox-custom[data-type="showTitle"]');
        const showTitle = showTitleCheckbox && showTitleCheckbox.classList.contains('checked');
        
        // 检查是否显示题目序号
        const showNumberCheckbox = document.querySelector('.checkbox-custom[data-type="showNumber"]');
        const showNumber = showNumberCheckbox && showNumberCheckbox.classList.contains('checked');
        
        // 检查是否显示姓名填写处
        const showNameCheckbox = document.querySelector('.checkbox-custom[data-type="showName"]');
        const showName = showNameCheckbox && showNameCheckbox.classList.contains('checked');
        
        // 直接从原始数据生成标题和日期，避免乱码
        const dayNumber = i + 1;
        const titleText = `第${dayNumber}天`;
        
        // 获取当天的日期
        const dateElement = dayContainer.querySelector('p');
        const dateText = dateElement ? dateElement.textContent.trim() : '';
        
        // 如果选择显示标题，则添加标题
        if (showTitle) {
            // 添加标题（使用简单文本，避免中文字符格式问题）
            pdf.setFontSize(18); // 减小标题字体大小
            pdf.setFont(undefined, 'bold');
            pdf.text(`Day ${dayNumber}`, 105, yPosition, { align: 'center' });
            yPosition += 12; // 减少标题与日期/姓名行之间的间距
        }
        
        // 添加日期和姓名行
        pdf.setFontSize(10); // 减小字体大小
        pdf.setFont(undefined, 'normal');
        
        if (showTitle && showName) {
            // 日期靠左，姓名靠右，显示在同一行
            pdf.text(dateText, 30, yPosition, { align: 'left' });
            pdf.text(`Name: ______________________`, 180, yPosition, { align: 'right' });
            yPosition += 15; // 减少与题目之间的间距
        } else if (showTitle) {
            // 只显示日期
            pdf.text(dateText, 105, yPosition, { align: 'center' });
            yPosition += 15; // 减少与题目之间的间距
        } else if (showName) {
            // 只显示姓名
            pdf.text(`Name: ______________________`, 105, yPosition, { align: 'center' });
            yPosition += 15; // 减少与题目之间的间距
        } else {
            // 既不显示标题也不显示姓名，减小顶部空白
            yPosition = 15;
        }
        
        // 获取当天的所有题目
        const problemElements = dayContainer.querySelectorAll('.flex.items-center.mb-4');
        const problemCount = problemElements.length;
        
        // 根据题目数量动态调整列数和字体大小
        let columns = 2;
        let fontSize = 12;
        let lineHeight = 15;
        
        if (problemCount > 60) {
            columns = 5; // 60题以上使用5列
            fontSize = 8; // 进一步减小字体大小
            lineHeight = 9; // 进一步减小行高
        } else if (problemCount > 40) {
            columns = 4;
            fontSize = 9; // 进一步减小字体大小
            lineHeight = 10; // 进一步减小行高
        } else if (problemCount > 20) {
            columns = 3;
            fontSize = 10; // 进一步减小字体大小
            lineHeight = 12; // 进一步减小行高
        }
        
        // 设置题目字体大小
        pdf.setFontSize(fontSize);
        
        // 计算每列的X坐标
        const xPositions = [];
        const pageWidth = 210; // A4宽度
        const marginLeft = 20;
        const marginRight = 20;
        const availableWidth = pageWidth - marginLeft - marginRight;
        const columnWidth = availableWidth / columns;
        
        for (let i = 0; i < columns; i++) {
            xPositions.push(marginLeft + (columnWidth * i) + 10); // 添加一些左边距
        }
        
        // 遍历每个题目，按多列布局
        for (let j = 0; j < problemElements.length; j += columns) {
            // 检查页面容量，如果剩余空间不足，调整布局
            if (yPosition > 250) {
                // 减少题目间距以适应更多题目
                lineHeight = Math.max(10, lineHeight - 2);
            }
            
            // 处理每列的题目
            for (let k = 0; k < columns; k++) {
                const problemIndex = j + k;
                if (problemIndex < problemElements.length) {
                    const problemElement = problemElements[problemIndex];
                    const problemNumber = problemElement.querySelector('span:first-child').textContent.trim();
                    const problemContent = problemElement.querySelector('span:nth-child(2)').textContent.trim();
                    let formattedProblem;
                    if (showNumber) {
                        formattedProblem = `${problemNumber}. ${problemContent}`;
                    } else {
                        formattedProblem = problemContent;
                    }
                    pdf.text(formattedProblem, xPositions[k], yPosition);
                }
            }
            
            // 下移到下一行
            yPosition += lineHeight;
        }
    }
    
    // 下载PDF
    pdf.save('小学数学每日一练_' + getTimestampFilename());
    
    // 隐藏加载提示
    hideNotification();
    showNotification('PDF下载成功！');
}

// 方案2：使用html2canvas和jsPDF
function generatePDFWithHtml2Canvas() {
    // 临时移除所有广告容器，避免html2canvas渲染时遇到reCAPTCHA错误
    const adContainers = document.querySelectorAll('[id^="ad"]');
    const originalAdStyles = Array.from(adContainers).map(ad => {
        const style = ad.style.display;
        ad.style.display = 'none';
        return style;
    });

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
    
    // 检查是否显示标题
    const showTitleCheckbox = document.querySelector('.checkbox-custom[data-type="showTitle"]');
    const showTitle = showTitleCheckbox && showTitleCheckbox.classList.contains('checked');
    
    // 检查是否显示题目序号
    const showNumberCheckbox = document.querySelector('.checkbox-custom[data-type="showNumber"]');
    const showNumber = showNumberCheckbox && showNumberCheckbox.classList.contains('checked');
    
    // 检查是否显示姓名填写处
    const showNameCheckbox = document.querySelector('.checkbox-custom[data-type="showName"]');
    const showName = showNameCheckbox && showNameCheckbox.classList.contains('checked');
    
    // 临时调整PDF内容区域的显示
    dayContainers.forEach(container => {
        const dayHeader = container.querySelector('.text-center.mb-6');
        let dateText = '';
        if (dayHeader) {
            if (showTitle) {
                // 移除原始的日期显示前，先保存日期文本
                const dateParagraph = dayHeader.querySelector('p');
                if (dateParagraph) {
                    dateText = dateParagraph.textContent.trim();
                    dateParagraph.remove();
                }
                dayHeader.style.display = 'block';
            } else {
                dayHeader.style.display = 'none';
            }
        }
        
        // 处理题目序号显示
        const problemElements = container.querySelectorAll('.flex.items-center.mb-4');
        problemElements.forEach(element => {
            const numberSpan = element.querySelector('span:first-child');
            if (numberSpan) {
                if (showNumber) {
                    numberSpan.style.display = 'flex';
                } else {
                    numberSpan.style.display = 'none';
                }
            }
        });
        
        // 处理日期和姓名行
        let dateNameElement = container.querySelector('.date-name-field');
        if (showTitle || showName) {
            if (!dateNameElement) {
                dateNameElement = document.createElement('div');
                dateNameElement.className = 'date-name-field flex justify-between items-center mb-4';
                
                // 使用之前保存的日期文本
                if (!dateText) {
                    // 如果没有保存的日期文本，尝试从其他地方获取
                    const originalDateParagraph = container.querySelector('.text-center.mb-6 p');
                    if (originalDateParagraph) {
                        dateText = originalDateParagraph.textContent.trim();
                    }
                }
                
                // 构建内容
                let content = '';
                if (showTitle && showName) {
                    content = `<div class="date-left">${dateText}</div><div class="name-right">Name: ______________________</div>`;
                } else if (showTitle) {
                    content = `<div class="date-center text-center w-full">${dateText}</div>`;
                } else if (showName) {
                    content = `<div class="name-center text-center w-full">Name: ______________________</div>`;
                }
                
                dateNameElement.innerHTML = content;
                
                const firstProblem = container.querySelector('.flex.items-center.mb-4');
                if (firstProblem) {
                    firstProblem.parentNode.insertBefore(dateNameElement, firstProblem);
                }
            } else {
                dateNameElement.style.display = 'flex';
            }
        } else if (dateNameElement) {
            dateNameElement.style.display = 'none';
        }
    });
    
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
        
        // 恢复广告容器的显示
        adContainers.forEach((ad, index) => {
            ad.style.display = originalAdStyles[index];
        });
        
        try {
            // 下载PDF
            pdf.save('小学数学每日一练_' + getTimestampFilename());
            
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
        
        // 恢复广告容器的显示
        adContainers.forEach((ad, index) => {
            ad.style.display = originalAdStyles[index];
        });
        
        console.error('html2canvas处理失败:', error);
        hideNotification();
        showNotification('生成PDF失败，请重试', 'error');
    });
}
