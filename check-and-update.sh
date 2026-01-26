#!/bin/bash

# 检测代码更新并自动部署

LOG_FILE="/tmp/auto-update.log"
LOG_TIME=$(date '+%Y-%m-%d %H:%M:%S')

echo "[$LOG_TIME] 开始检查代码更新..." >> $LOG_FILE

# 检查是否有更新
HAS_UPDATE=false

# 检查 zcgames
if [ -d "../zcgames" ]; then
    cd ../zcgames
    git fetch origin $(git rev-parse --abbrev-ref HEAD) >> $LOG_FILE 2>&1
    LOCAL=$(git rev-parse HEAD)
    REMOTE=$(git rev-parse @{u})
    if [ "$LOCAL" != "$REMOTE" ]; then
        echo "[$LOG_TIME] zcgames 有新代码" >> $LOG_FILE
        HAS_UPDATE=true
    fi
    cd -
fi

# 检查 edutool
cd .
git fetch origin $(git rev-parse --abbrev-ref HEAD) >> $LOG_FILE 2>&1
LOCAL=$(git rev-parse HEAD)
REMOTE=$(git rev-parse @{u})
if [ "$LOCAL" != "$REMOTE" ]; then
    echo "[$LOG_TIME] edutool 有新代码" >> $LOG_FILE
    HAS_UPDATE=true
fi

# 检查 webtool
if [ -d "../webtool" ]; then
    cd ../webtool
    git fetch origin $(git rev-parse --abbrev-ref HEAD) >> $LOG_FILE 2>&1
    LOCAL=$(git rev-parse HEAD)
    REMOTE=$(git rev-parse @{u})
    if [ "$LOCAL" != "$REMOTE" ]; then
        echo "[$LOG_TIME] webtool 有新代码" >> $LOG_FILE
        HAS_UPDATE=true
    fi
    cd -
fi

# 如果有更新，执行部署
if [ "$HAS_UPDATE" = true ]; then
    echo "[$LOG_TIME] 检测到代码更新，开始自动部署..." >> $LOG_FILE
    ./pull-all.sh >> $LOG_FILE 2>&1
    docker-compose restart >> $LOG_FILE 2>&1
    echo "[$LOG_TIME] 自动部署完成！" >> $LOG_FILE
else
    echo "[$LOG_TIME] 没有检测到代码更新" >> $LOG_FILE
fi

echo "----------------------------------------" >> $LOG_FILE
