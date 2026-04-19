import Link from 'next/link';

export default function CreateToken() {
  return (
    <div>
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
          </div>
        </div>
      </nav>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '60px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '12px' }}>
            创建您的 <span className="hero-gradient">代币</span>
          </h1>
          <p style={{ color: '#94a3b8' }}>填写以下信息，一键部署您的智能合约</p>
        </div>

        <div className="card" style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>选择公链</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
            {['BSC (Binance Smart Chain)', 'Ethereum', 'Polygon', 'Base'].map((chain, i) => (
              <div key={i} style={{ padding: '16px', borderRadius: '8px', border: '2px solid #475569', background: i === 0 ? 'rgba(250, 204, 21, 0.1)' : 'transparent', borderColor: i === 0 ? '#facc15' : '#475569', cursor: 'pointer' }}>
                <div style={{ fontWeight: 600 }}>{chain}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>代币信息</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>代币名称</label>
              <input
                type="text"
                placeholder="例如：My Awesome Token"
                style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', background: '#1e293b', border: '1px solid #475569', color: 'white', fontSize: '16px' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>代币符号</label>
              <input
                type="text"
                placeholder="例如：MAT"
                style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', background: '#1e293b', border: '1px solid #475569', color: 'white', fontSize: '16px' }}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>总供应量</label>
                <input
                  type="number"
                  placeholder="例如：1000000"
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', background: '#1e293b', border: '1px solid #475569', color: 'white', fontSize: '16px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>小数位数</label>
                <select
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', background: '#1e293b', border: '1px solid #475569', color: 'white', fontSize: '16px' }}
                >
                  <option value="18">18</option>
                  <option value="9">9</option>
                  <option value="6">6</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <button className="btn btn-primary" style={{ fontSize: '18px' }}>
            部署代币
          </button>
        </div>
      </div>
    </div>
  );
}
