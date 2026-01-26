# 中小学每日一练系统

一个包含多个教育类工具的 Web 应用，包括数学练习、文字工具、打字游戏等。

## 项目结构

本项目采用 Docker 部署方式，集成了三个子项目：
- **edutool**：中小学每日一练系统（当前项目）
- **zcgames**：游戏项目
- **webtool**：Web 工具项目

## 目录结构要求

```
~/workspace/
├── zcgames/          # 游戏项目
├── webtool/          # Web 工具项目
└── edutool/          # 当前项目
    ├── Dockerfile.combined
    ├── docker-compose.yml
    ├── nginx.conf
    ├── pull-all.sh
    ├── deploy.sh
    ├── status.sh
    ├── build-and-run.sh
    └── ...
```

## Docker 部署

### 完整使用步骤

#### 步骤 1: 确保目录结构正确

确保你的目录结构如下：
```
~/workspace/
├── zcgames/          # zcgames 项目
├── webtool/          # webtool 项目
└── edutool/          # 当前项目
```

#### 步骤 2: 进入项目目录

```bash
cd ~/workspace/edutool
```

#### 步骤 3: 首次部署

```bash
# 一键部署（推荐）
./deploy.sh
```

这个脚本会自动：
1. 拉取所有项目的最新代码
2. 构建 Docker 镜像
3. 启动容器

#### 步骤 4: 启动自动更新

```bash
./setup-auto-update.sh
```

这样每 5 分钟会自动检查并更新代码。

#### 步骤 5: 访问项目

打开浏览器访问：
- **首页**: http://localhost:8080/
- **ZCGames**: http://localhost:8080/zcgames/
- **EduTool**: http://localhost:8080/edutool/
- **WebTool**: http://localhost:8080/webtool/

### 快速开始

```bash
# 一键部署（推荐）
./deploy.sh

# 或分步操作
./pull-all.sh          # 拉取所有项目最新代码
docker-compose build   # 构建 Docker 镜像
docker-compose up -d   # 启动容器
```

### 访问地址

部署成功后，可以通过以下地址访问：

- **首页**：http://localhost:8080/
- **ZCGames**：http://localhost:8080/zcgames/
- **EduTool**：http://localhost:8080/edutool/
- **WebTool**：http://localhost:8080/webtool/

### 脚本说明

| 脚本 | 功能 |
|------|------|
| `deploy.sh` | 一键部署（拉取代码 + 构建 + 启动） |
| `pull-all.sh` | 拉取所有项目最新代码 |
| `status.sh` | 查看所有项目的 Git 状态 |
| `build-and-run.sh` | 仅构建并启动容器 |
| `check-and-update.sh` | 检测代码更新并自动部署 |
| `setup-auto-update.sh` | 设置自动更新服务（每5分钟） |
| `stop-auto-update.sh` | 停止自动更新服务 |

### 常用命令

```bash
# 查看容器状态
docker-compose ps

# 查看日志
docker-compose logs -f

# 停止容器
docker-compose down

# 重启容器
docker-compose restart

# 重新构建并启动
docker-compose up -d --build
```

### 自动更新

设置后每 5 分钟自动检测代码更新，如果有更新则自动拉取并重启容器。

```bash
# 启动自动更新
./setup-auto-update.sh

# 查看更新日志
tail -f /tmp/edutool-auto-update.log
tail -f /tmp/auto-update.log

# 停止自动更新
./stop-auto-update.sh
```

### 代码更新

所有项目通过卷挂载的方式映射到容器，代码修改后会自动生效，无需重新构建容器。

如需更新远程仓库代码：
```bash
./pull-all.sh
```

### 常用操作速查

| 操作 | 命令 |
|------|------|
| 查看自动更新日志 | `tail -f /tmp/edutool-auto-update.log` |
| 手动拉取代码 | `./pull-all.sh` |
| 查看项目状态 | `./status.sh` |
| 重启容器 | `docker-compose restart` |
| 停止自动更新 | `./stop-auto-update.sh` |
| 停止所有服务 | `docker-compose down` |

## 功能特点

- **数学每日一练**：可设置每天题目数量、生成天数、起始日期、难度级别和题目类型
- **多种难度级别**：简单、中等、困难
- **丰富的题目类型**：加法、减法、乘法、除法、混合运算、应用题、几何题、分数题
- **实时预览**：生成题目后可直接预览
- **PDF导出**：一键导出为 PDF 文件

## 技术栈

- HTML5
- CSS3 (Tailwind CSS)
- JavaScript
- Nginx
- Docker & Docker Compose

## 注意事项

- 确保 zcgames、webtool 和 edutool 在同一级目录
- 确保端口 80 未被占用
- 首次部署需要构建 Docker 镜像，可能需要较长时间
- 如需修改端口，请编辑 `docker-compose.yml` 文件中的 ports 配置