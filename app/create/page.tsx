'use client';

import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseUnits } from 'viem';
import { Coins, Loader2, CheckCircle2, ArrowRight } from 'lucide-react';

// 标准代币合约ABI（简化版）
const tokenAbi = [
  {
    inputs: [
      { internalType: 'string[]', name: 'stringParams', type: 'string[]' },
      { internalType: 'address[]', name: 'addressParams', type: 'address[]' },
      { internalType: 'uint256[]', name: 'numberParams', type: 'uint256[]' },
      { internalType: 'bool[]', name: 'boolParams', type: 'bool[]' },
    ],
    stateMutability: 'nonpayable',
    type: 'constructor',
  },
  {
    inputs: [],
    name: 'name',
    outputs: [{ internalType: 'string', name: '', type: 'string' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'symbol',
    outputs: [{ internalType: 'string', name: '', type: 'string' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'decimals',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'totalSupply',
    outputs: [{ internalType: 'uint256', name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
] as const;

const tokenTemplates = [
  {
    id: 'standard',
    name: '标准代币',
    description: '干净合约、无税无功能、适合简单场景',
    features: ['无交易税', '无额外功能', 'Ave检测全绿', '开源友好'],
  },
  {
    id: 'reflow',
    name: '营销回流代币',
    description: '获取营销手续费，支持代币营销',
    features: ['营销税', '自动回流', '资金池管理'],
  },
  {
    id: 'holddiv',
    name: '持币分红',
    description: '用户持有代币获得分红，增加用户粘性',
    features: ['持币分红', '自动发放', '用户粘性'],
  },
  {
    id: 'lpdiv',
    name: 'LP分红代币',
    description: '加池参与分红、池子越来越厚，币价螺旋上涨',
    features: ['LP分红', '池子增厚', '币价上涨'],
  },
  {
    id: 'divself',
    name: '分红本币',
    description: '简单干净合约,无黑白名单,无权限,加池自动开盘',
    features: ['无黑白名单', '无权限', '自动开盘', '持币获益'],
  },
  {
    id: 'recomlp',
    name: 'LP分红+推荐奖励',
    description: '下级交易、上级奖励、持续裂变、壮大规模',
    features: ['LP分红', '推荐奖励', '裂变增长', '社区壮大'],
  },
  {
    id: 'nftdiv',
    name: 'NFT分红',
    description: '持有NFT，获得分红，提高NFT价值',
    features: ['NFT分红', 'NFT增值', '持有者激励'],
  },
  {
    id: 'blackhold',
    name: '黑洞分红',
    description: '销毁代币，获取分红，减少代币总量',
    features: ['黑洞销毁', '分红机制', '通缩模型'],
  },
  {
    id: 'inters',
    name: '持币复利+推荐奖励',
    description: '持币自动生息、代币资产累积、打造去中心化银行',
    features: ['持币复利', '自动生息', '推荐奖励', '资产累积'],
  },
  {
    id: 'erc314',
    name: '314协议代币',
    description: '席卷全球创新314玩法、无需swap即可兑换',
    features: ['314协议', '无需Swap', '交易冷却', '防夹子'],
  },
];

export default function CreateTokenPage() {
  const { address, isConnected } = useAccount();
  const [step, setStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState('standard');
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    decimals: '18',
    supply: '1000000',
  });
  const [deployHash, setDeployHash] = useState<`0x${string}` | undefined>();

  const { data: hash, writeContract, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  });

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
  };

  const handleNextStep = () => {
    if (step === 1 && selectedTemplate) {
      setStep(2);
    } else if (step === 2 && formData.name && formData.symbol) {
      setStep(3);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleDeploy = async () => {
    if (!address || selectedTemplate !== 'standard') return;

    try {
      const stringParams = [formData.name, formData.symbol];
      const addressParams = [address];
      const numberParams = [
        BigInt(formData.decimals),
        parseUnits(formData.supply, Number(formData.decimals)),
      ];
      const boolParams: boolean[] = [];

      writeContract({
        abi: tokenAbi,
        bytecode: '0x', // 需要实际的合约字节码
        args: [stringParams, addressParams, numberParams, boolParams],
      });
    } catch (err) {
      console.error('部署失败:', err);
    }
  };

  if (!isConnected) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center">
        <Coins className="h-16 w-16 mx-auto text-yellow-500 mb-4" />
        <h1 className="text-3xl font-bold mb-4">创建您的代币</h1>
        <p className="text-gray-400 mb-8">请先连接钱包以开始创建代币</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      {/* 步骤指示器 */}
      <div className="flex items-center justify-center mb-12">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                s < step
                  ? 'bg-green-500 text-white'
                  : s === step
                  ? 'bg-yellow-500 text-black'
                  : 'bg-gray-700 text-gray-400'
              }`}
            >
              {s < step ? <CheckCircle2 className="h-6 w-6" /> : s}
            </div>
            {s < 3 && (
              <div
                className={`w-24 h-1 mx-2 ${
                  s < step ? 'bg-green-500' : 'bg-gray-700'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* 步骤内容 */}
      {step === 1 && (
        <div>
          <h2 className="text-2xl font-bold mb-6 text-center">选择代币模板</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {tokenTemplates.map((template) => (
              <div
                key={template.id}
                onClick={() => handleTemplateSelect(template.id)}
                className={`p-5 rounded-xl border-2 cursor-pointer transition-all hover:scale-[1.02] ${
                  selectedTemplate === template.id
                    ? 'border-yellow-500 bg-yellow-500/10'
                    : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                }`}
              >
                <div className="mb-3">
                  <h3 className="text-lg font-bold">{template.name}</h3>
                  <p className="text-gray-400 text-sm mt-1 line-clamp-2">
                    {template.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {template.features.map((feature, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 bg-gray-700 rounded-full text-xs"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-end">
            <button
              onClick={handleNextStep}
              disabled={!selectedTemplate}
              className="px-8 py-3 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              下一步
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h2 className="text-2xl font-bold mb-6 text-center">配置代币参数</h2>
          <div className="max-w-md mx-auto space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">代币名称</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="例如: My Token"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">代币符号</label>
              <input
                type="text"
                value={formData.symbol}
                onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
                placeholder="例如: MTK"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">小数位数</label>
                <input
                  type="number"
                  value={formData.decimals}
                  onChange={(e) => setFormData({ ...formData, decimals: e.target.value })}
                  placeholder="18"
                  min="0"
                  max="18"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">总供应量</label>
                <input
                  type="number"
                  value={formData.supply}
                  onChange={(e) => setFormData({ ...formData, supply: e.target.value })}
                  placeholder="1000000"
                  min="1"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-yellow-500"
                />
              </div>
            </div>
          </div>
          <div className="mt-8 flex justify-between">
            <button
              onClick={handlePrevStep}
              className="px-6 py-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors"
            >
              上一步
            </button>
            <button
              onClick={handleNextStep}
              disabled={!formData.name || !formData.symbol}
              className="px-8 py-3 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              下一步
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <h2 className="text-2xl font-bold mb-6 text-center">确认并部署</h2>
          <div className="max-w-md mx-auto bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <h3 className="font-bold mb-4">代币信息预览</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">模板:</span>
                <span>{tokenTemplates.find((t) => t.id === selectedTemplate)?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">名称:</span>
                <span>{formData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">符号:</span>
                <span>{formData.symbol}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">小数位数:</span>
                <span>{formData.decimals}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">总供应量:</span>
                <span>{formData.supply}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">接收地址:</span>
                <span className="font-mono text-sm truncate max-w-[200px]">{address}</span>
              </div>
            </div>
          </div>

          {error && (
            <div className="max-w-md mx-auto mt-6 p-4 bg-red-500/10 border border-red-500 rounded-lg text-red-400">
              部署失败: {error.message}
            </div>
          )}

          {isConfirmed && (
            <div className="max-w-md mx-auto mt-6 p-4 bg-green-500/10 border border-green-500 rounded-lg text-green-400">
              <CheckCircle2 className="h-6 w-6 inline mr-2" />
              代币部署成功！
            </div>
          )}

          <div className="mt-8 flex justify-between">
            <button
              onClick={handlePrevStep}
              className="px-6 py-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors"
            >
              上一步
            </button>
            <button
              onClick={handleDeploy}
              disabled={isPending || isConfirming}
              className="px-8 py-3 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              {isPending || isConfirming ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  {isPending ? '确认交易...' : '部署中...'}
                </>
              ) : (
                <>部署代币</>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
