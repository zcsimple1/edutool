#!/bin/bash

# 拉取所有项目的最新代码

echo "================================"
echo "开始拉取所有项目的最新代码..."
echo "================================"

# 拉取 zcgames 项目
echo ""
echo "[1/3] 拉取 zcgames..."
if [ -d "../zcgames" ]; then
    cd ../zcgames
    git pull origin $(git rev-parse --abbrev-ref HEAD)
    cd -
else
    echo "⚠️  zcgames 目录不存在，跳过"
fi

# 拉取 edutool 项目
echo ""
echo "[2/3] 拉取 edutool..."
if [ -d "." ]; then
    git pull origin $(git rev-parse --abbrev-ref HEAD)
else
    echo "⚠️  edutool 目录不存在，跳过"
fi

# 拉取 webtool 项目
echo ""
echo "[3/3] 拉取 webtool..."
if [ -d "../webtool" ]; then
    cd ../webtool
    git pull origin $(git rev-parse --abbrev-ref HEAD)
    cd -
else
    echo "⚠️  webtool 目录不存在，跳过"
fi

echo ""
echo "================================"
echo "✅ 所有代码拉取完成！"
echo "================================"
