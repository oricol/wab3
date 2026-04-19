'use client';

import Link from 'next/link';
import { WalletConnectButton } from '@/components/WalletConnectButton';

export default function Home() {
  const features = [
    { icon: '🪙', title: '多链支持', desc: '支持 BSC、ETH、Polygon、Base 等 20+ 主流公链' },
    { icon: '⚡', title: '一键部署', desc: '60 秒快速部署智能合约，无需编程知识' },
    { icon: '🛡️', title: '安全可靠', desc: '经过审计的标准合约模板，资产安全有保障' },
    { icon: '🌍', title: '开源透明', desc: '合约代码完全开源，可自行验证' },
    { icon: '📊', title: '丰富功能', desc: '支持分红、销毁、反射等多种高级功能' },
    { icon: '👥', title: '批量操作', desc: '批量空投、批量转账，节省 90% Gas 费' },
  ];

  const chains = [
    { name: 'BSC', icon: '🔶' },
    { name: 'ETH', icon: '🔷' },
    { name: 'Polygon', icon: '💜' },
    { name: 'Base', icon: '🔵' },
    { name: 'Arbitrum', icon: '🔹' },
    { name: 'Optimism', icon: '🔴' },
  ];

  return (
    <div>
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-content">
          <Link href="/" className="logo">
            <div className="logo-icon">🍌</div>
            <span>TokenTool</span>
          </Link>
          <div className="nav-links">
            <Link href="/" className="nav-link">首页</Link>
            <Link href="/create-token" className="nav-link">创建代币</Link>
            <Link href="/multisend" className="nav-link">批量转账</Link>
            <Link href="/liquidity" className="nav-link">流动性管理</Link>
            <WalletConnectButton />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div style={{ display: 'inline-flex', alignItems: 'center', padding: '8px 16px', borderRadius: '9999px', background: 'rgba(30, 41, 59, 0.8)', border: '1px solid #475569', marginBottom: '24px' }}>
          <span style={{ width: '8px', height: '8px', background: '#22c55e', borderRadius: '50%', marginRight: '8px', animation: 'pulse 2s infinite' }}></span>
          <span style={{ fontSize: '14px', color: '#cbd5e1' }}>v1.0 正式上线</span>
        </div>
        <h1 className="hero-title">
          专业的
          <span className="hero-gradient"> Web3 发币平台</span>
        </h1>
        <p className="hero-desc">
          零代码一键发币，专为 Web3 开发者设计。支持多链部署，
          集成批量空投、流动性管理及市值管理功能。
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <Link href="/create-token" className="btn btn-primary">
            立即开始 →
          </Link>
          <Link href="/" className="btn btn-secondary">
            了解更多
          </Link>
        </div>
      </section>

      {/* Chains Section */}
      <section style={{ background: 'rgba(15, 23, 42, 0.5)', borderTop: '1px solid #334155', borderBottom: '1px solid #334155', padding: '40px 20px' }}>
        <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '24px' }}>支持的公链</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', justifyContent: 'center', maxWidth: '800px', margin: '0 auto' }}>
          {chains.map((chain) => (
            <div key={chain.name} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '8px', background: 'rgba(30, 41, 59, 0.8)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <span style={{ fontSize: '24px' }}>{chain.icon}</span>
              <span style={{ fontWeight: 600 }}>{chain.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2 className="features-title">
          为什么选择 <span className="hero-gradient">TokenTool</span>？
        </h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="card">
              <div className="card-icon">{feature.icon}</div>
              <div className="card-title">{feature.title}</div>
              <div className="card-desc">{feature.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ maxWidth: '800px', margin: '0 auto', padding: '60px 20px', textAlign: 'center', background: 'linear-gradient(135deg, rgba(250, 204, 21, 0.1) 0%, rgba(249, 115, 22, 0.1) 100%)', borderRadius: '16px', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '16px' }}>
          准备好创建您的代币了吗？
        </h2>
        <p style={{ color: '#94a3b8', marginBottom: '32px' }}>
          加入数千名开发者，使用 TokenTool 快速启动您的 Web3 项目
        </p>
        <Link href="/create-token" className="btn btn-primary">
          免费开始 →
        </Link>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 TokenTool. All rights reserved.</p>
      </footer>
    </div>
  );
}
