// 生成应用题
function generateApplicationProblem(difficulty, numberRange) {
    const template = getRandomApplicationTemplate(difficulty);
    return fillTemplate(template, difficulty, numberRange);
}
