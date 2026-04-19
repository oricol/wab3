# Web3 Token Platform - 一键发币平台

一个类似 BananaTool 的专业 Web3 一键发币平台，支持多链部署。

## 🚀 功能特性

- **多链支持**: BSC、ETH、Polygon、Base、Arbitrum、Optimism
- **一键发币**: 标准版、销毁版、分红版多种合约模板
- **批量转账**: 节省 90% Gas 费的批量空投工具
- **流动性管理**: 添加流动性、锁定 LP、放弃权限
- **钱包连接**: RainbowKit 支持的多钱包连接

## 🛠️ 技术栈

- **框架**: Next.js 14 + React 18 + TypeScript
- **样式**: Tailwind CSS
- **Web3**: Wagmi + Viem + RainbowKit
- **状态管理**: TanStack React Query

## 📦 快速开始

### 1. 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 2. 配置环境变量

获取 WalletConnect Project ID: https://cloud.walletconnect.com/

编辑 `lib/web3-provider.tsx`，替换 `YOUR_PROJECT_ID`：

```typescript
projectId: 'your-actual-project-id',
```

### 3. 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看效果。

## 📁 项目结构

```
web3-token-platform/
├── app/
│   ├── page.tsx              # 首页
│   ├── layout.tsx            # 布局
│   ├── create-token/         # 创建代币页面
│   ├── multisend/            # 批量转账页面
│   └── liquidity/            # 流动性管理页面
├── components/
│   └── navbar.tsx            # 导航栏组件
├── lib/
│   └── web3-provider.tsx     # Web3 配置
├── styles/
│   └── globals.css           # 全局样式
└── package.json
```

## 🎨 主要页面

### 1. 首页 (/)
- 功能展示
- 支持公链列表
- 特性介绍
- CTA 引导

### 2. 创建代币 (/create-token)
- 公链选择
- 代币类型选择
- 代币信息填写
- 部署功能

### 3. 批量转账 (/multisend)
- 代币选择
- 批量地址输入
- 数量配置
- 预览和发送

### 4. 流动性管理 (/liquidity)
- 添加流动性
- 锁定 LP
- 放弃权限

## 🔧 自定义配置

### 修改主题颜色

编辑 `tailwind.config.js`:

```javascript
colors: {
  primary: '#facc15',  // 主色调
  secondary: '#1e293b',
  dark: '#0f172a',
}
```

### 添加更多公链

编辑 `lib/web3-provider.tsx`:

```typescript
chains: [mainnet, bsc, polygon, base, arbitrum, optimism, yourChain],
```

## 🚀 部署

### Vercel 部署

```bash
# 1. Push 到 GitHub
# 2. 在 Vercel 中导入项目
# 3. 配置环境变量
# 4. 部署！
```

### 本地构建

```bash
npm run build
npm start
```

## 📝 注意事项

1. **WalletConnect Project ID**: 必须配置才能使用钱包连接功能
2. **智能合约**: 本项目是前端界面，需要部署真实的智能合约才能完全使用
3. **测试网络**: 建议先在测试网络测试功能

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License
