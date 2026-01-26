#!/bin/bash

# 构建并运行组合部署

echo "================================"
echo "构建 Docker 镜像..."
echo "================================"
docker-compose build

echo ""
echo "================================"
echo "启动容器..."
echo "================================"
docker-compose up -d

echo ""
echo "================================"
echo "部署完成！"
echo "================================"
echo ""
echo "目录结构："
echo "  - edutool/    (当前目录)"
echo "  - zcgames/    (同级目录)"
echo "  - webtool/    (同级目录)"
echo ""
echo "访问地址："
echo "  - 首页: http://localhost/"
echo "  - ZCGames: http://localhost/zcgames/"
echo "  - EduTool: http://localhost/edutool/"
echo "  - WebTool: http://localhost/webtool/"
echo ""
echo "代码管理："
echo "  - 拉取最新代码: ./pull-all.sh"
echo "  - 修改代码后自动生效（通过卷挂载）"
echo "  - 重启容器: docker-compose restart"
echo ""
echo "常用命令："
echo "  - 查看日志: docker-compose logs -f"
echo "  - 停止容器: docker-compose down"
echo "  - 重启容器: docker-compose restart"
echo ""

