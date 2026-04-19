import type { Metadata } from 'next';
import { Web3Provider } from '@/lib/web3-provider';

export const metadata: Metadata = {
  title: 'Web3 Token Platform - 一键发币平台',
  description: '专业的多链代币创建工具，支持 BSC、ETH、Base 等主流公链',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <style>{`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
            color: white;
            min-height: 100vh;
          }
          .nav {
            background: rgba(15, 23, 42, 0.95);
            border-bottom: 1px solid #334155;
            padding: 0 20px;
            position: sticky;
            top: 0;
            z-index: 50;
          }
          .nav-content {
            max-width: 1200px;
            margin: 0 auto;
            height: 64px;
            display: flex;
            align-items: center;
            justify-content: space-between;
          }
          .logo {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 20px;
            font-weight: bold;
            background: linear-gradient(135deg, #facc15 0%, #f97316 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          .logo-icon {
            width: 40px;
            height: 40px;
            background: linear-gradient(135deg, #facc15 0%, #f97316 100%);
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            color: #0f172a;
          }
          .nav-links {
            display: flex;
            gap: 30px;
            align-items: center;
          }
          .nav-link {
            color: #cbd5e1;
            text-decoration: none;
            font-weight: 500;
            transition: color 0.2s;
          }
          .nav-link:hover {
            color: #facc15;
          }
          .hero {
            max-width: 1200px;
            margin: 0 auto;
            padding: 80px 20px;
            text-align: center;
          }
          .hero-title {
            font-size: 48px;
            font-weight: bold;
            margin-bottom: 20px;
          }
          .hero-gradient {
            background: linear-gradient(135deg, #facc15 0%, #f97316 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          .hero-desc {
            font-size: 18px;
            color: #94a3b8;
            max-width: 600px;
            margin: 0 auto 40px;
          }
          .btn {
            display: inline-block;
            padding: 14px 32px;
            border-radius: 8px;
            font-weight: bold;
            text-decoration: none;
            transition: all 0.2s;
            cursor: pointer;
            border: none;
            font-size: 16px;
          }
          .btn-primary {
            background: linear-gradient(135deg, #facc15 0%, #f97316 100%);
            color: #0f172a;
          }
          .btn-primary:hover {
            transform: scale(1.05);
          }
          .btn-secondary {
            background: #334155;
            color: white;
            border: 1px solid #475569;
          }
          .features {
            max-width: 1200px;
            margin: 0 auto;
            padding: 60px 20px;
          }
          .features-title {
            text-align: center;
            font-size: 32px;
            font-weight: bold;
            margin-bottom: 40px;
          }
          .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 24px;
          }
          .card {
            background: rgba(30, 41, 59, 0.8);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 12px;
            padding: 24px;
          }
          .card-icon {
            width: 56px;
            height: 56px;
            background: linear-gradient(135deg, rgba(250, 204, 21, 0.2) 0%, rgba(249, 115, 22, 0.2) 100%);
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            margin-bottom: 16px;
          }
          .card-title {
            font-size: 18px;
            font-weight: bold;
            margin-bottom: 8px;
          }
          .card-desc {
            color: #94a3b8;
          }
          .footer {
            border-top: 1px solid #334155;
            padding: 40px 20px;
            text-align: center;
            color: #64748b;
            margin-top: 60px;
          }
        `}</style>
      </head>
      <body>
        <Web3Provider>
          {children}
        </Web3Provider>
      </body>
    </html>
  );
}
