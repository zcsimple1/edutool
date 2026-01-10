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
        
        let yPosition = 30; // 起始Y位置
        
        // 直接从原始数据生成标题和日期，避免乱码
        const dayNumber = i + 1;
        const titleText = `第${dayNumber}天`;
        
        // 获取当天的日期
        const dateElement = dayContainer.querySelector('p');
        const dateText = dateElement ? dateElement.textContent.trim() : '';
        
        // 添加标题（使用简单文本，避免中文字符格式问题）
        pdf.setFontSize(20);
        pdf.setFont(undefined, 'bold');
        pdf.text(`Day ${dayNumber}`, 105, yPosition, { align: 'center' });
        yPosition += 15;
        
        // 添加日期
        pdf.setFontSize(12);
        pdf.setFont(undefined, 'normal');
        pdf.text(dateText, 105, yPosition, { align: 'center' });
        yPosition += 30;
        
        // 获取当天的所有题目
        const problemElements = dayContainer.querySelectorAll('.flex.items-center.mb-4');
        
        // 设置题目字体大小
        pdf.setFontSize(12);
        
        // 题目显示在两列
        const leftX = 30;
        const rightX = 110;
        let lineHeight = 15;
        
        // 遍历每个题目，按两列布局
        for (let j = 0; j < problemElements.length; j += 2) {
            // 检查页面容量，如果剩余空间不足，调整布局
            if (yPosition > 250) {
                // 减少题目间距以适应更多题目
                lineHeight = 12;
            }
            
            // 处理左侧题目
            if (j < problemElements.length) {
                const problemElement = problemElements[j];
                const problemNumber = problemElement.querySelector('span:first-child').textContent.trim();
                const problemContent = problemElement.querySelector('span:nth-child(2)').textContent.trim();
                const formattedProblem = `${problemNumber}. ${problemContent}`;
                pdf.text(formattedProblem, leftX, yPosition);
            }
            
            // 处理右侧题目
            if (j + 1 < problemElements.length) {
                const problemElement = problemElements[j + 1];
                const problemNumber = problemElement.querySelector('span:first-child').textContent.trim();
                const problemContent = problemElement.querySelector('span:nth-child(2)').textContent.trim();
                const formattedProblem = `${problemNumber}. ${problemContent}`;
                pdf.text(formattedProblem, rightX, yPosition);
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
