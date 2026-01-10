// 应用题模板库
const applicationTemplates = {
    easy: [
        '小明有{{num1}}个苹果，小红有{{num2}}个苹果，他们一共有多少个苹果？',
        '妈妈买了{{num1}}个香蕉，吃了{{num2}}个，还剩多少个？',
        '教室里有{{num1}}张桌子，每张桌子坐{{num2}}个小朋友，一共可以坐多少个小朋友？',
        '一本书有{{num1}}页，小明每天看{{num2}}页，几天可以看完？',
        '一盒铅笔有{{num1}}支，老师买了{{num2}}盒，一共有多少支铅笔？',
        '小红有{{num1}}颗糖，分给{{num2}}个小朋友，每个小朋友分到几颗糖？',
        '小明跑了{{num1}}米，小红跑了{{num2}}米，小明比小红多跑了多少米？',
        '妈妈煮了{{num1}}个饺子，小明吃了{{num2}}个，还剩多少个饺子？',
        '学校有{{num1}}棵树，又种了{{num2}}棵，现在一共有多少棵树？',
        '爸爸买了{{num1}}个气球，分给小明和小红，每人分到{{num2}}个，还剩多少个气球？'
    ],
    medium: [
        '超市里每千克苹果{{num1}}元，妈妈买了{{num2}}千克，一共需要多少钱？',
        '小明从家到学校要走{{num1}}分钟，他每天早上7:30出发，什么时候能到学校？',
        '学校组织植树活动，每个同学种{{num1}}棵树，{{num2}}个同学一共可以种多少棵树？',
        '小红有{{num1}}元零花钱，买了一本{{num2}}元的书和一支{{num3}}元的笔，还剩多少钱？',
        '一辆汽车每小时行驶{{num1}}千米，行驶了{{num2}}小时，一共行驶了多少千米？',
        '学校操场一圈是{{num1}}米，小明跑了{{num2}}圈，一共跑了多少米？',
        '一件衣服原价{{num1}}元，现在打八折，买这件衣服需要多少钱？',
        '小明有{{num1}}张邮票，小红的邮票数是小明的{{num2}}倍，小红有多少张邮票？',
        '妈妈做了{{num1}}个包子，全家每天吃{{num2}}个，这些包子可以吃几天？',
        '一本书有{{num1}}页，小明看了{{num2}}页，剩下的要在{{num3}}天看完，每天需要看多少页？'
    ],
    hard: [
        '一辆汽车每小时行驶{{num1}}千米，从A地到B地需要{{num2}}小时{{num3}}分钟，A地到B地的距离是多少千米？',
        '超市里的牛奶原价每盒{{num1}}元，现在打八折，买{{num2}}盒需要多少钱？',
        '小明期末考试语文、数学、英语的平均分是{{num1}}分，其中语文{{num2}}分，数学{{num3}}分，英语多少分？',
        '一个长方形的周长是{{num1}}厘米，长是{{num2}}厘米，宽是多少厘米？面积是多少平方厘米？',
        '学校组织运动会，参加跑步的有{{num1}}人，参加跳远的有{{num2}}人，参加跳绳的有{{num3}}人，总共有多少人参加运动会？',
        '爸爸买了一辆自行车，原价{{num1}}元，打九折后，又便宜了{{num2}}元，实际花了多少钱？',
        '一个游泳池长{{num1}}米，宽{{num2}}米，深{{num3}}米，这个游泳池的占地面积是多少平方米？',
        '小明每天早上6:30起床，晚上9:30睡觉，他每天睡多少小时？',
        '一辆公交车上原来有{{num1}}人，到第一站下车{{num2}}人，上车{{num3}}人，现在车上有多少人？',
        '小红看一本{{num1}}页的书，第一天看了全书的{{num2}}%，第二天看了全书的{{num3}}%，还剩多少页没看？'
    ]
};

// 根据难度获取随机应用题模板
function getRandomApplicationTemplate(difficulty) {
    const templates = applicationTemplates[difficulty] || applicationTemplates.medium;
    const randomIndex = Math.floor(Math.random() * templates.length);
    return templates[randomIndex];
}

// 填充模板中的变量
function fillTemplate(template, difficulty, numberRange) {
    // 根据难度和范围生成合适的数字
    function getRandomNumber() {
        if (numberRange <= 20) {
            return Math.floor(Math.random() * 20) + 1;
        } else if (numberRange <= 100) {
            return Math.floor(Math.random() * 100) + 1;
        } else {
            return Math.floor(Math.random() * 500) + 1;
        }
    }
    
    // 替换模板中的变量
    let filled = template;
    let match;
    const regex = /{{num(\d+)}}/g;
    
    while ((match = regex.exec(template)) !== null) {
        const num = getRandomNumber();
        filled = filled.replace(new RegExp(`{{num${match[1]}}}`, 'g'), num);
    }
    
    return filled;
}
