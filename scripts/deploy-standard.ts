import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);
  console.log("Account balance:", (await deployer.getBalance()).toString());

  const Token = await ethers.getContractFactory("Token");
  
  // 代币参数
  const name = "My Token";
  const symbol = "MTK";
  const decimals = 18;
  const totalSupply = ethers.utils.parseUnits("1000000", decimals); // 100万枚
  const receiveAddress = deployer.address;

  // 构造函数参数
  const stringParams = [name, symbol];
  const addressParams = [receiveAddress];
  const numberParams = [decimals, totalSupply];
  const boolParams: boolean[] = [];

  const token = await Token.deploy(stringParams, addressParams, numberParams, boolParams);

  await token.deployed();

  console.log("Token deployed to:", token.address);
  console.log("Token Name:", await token.name());
  console.log("Token Symbol:", await token.symbol());
  console.log("Token Decimals:", await token.decimals());
  console.log("Total Supply:", await token.totalSupply());
  console.log("Deployer Balance:", await token.balanceOf(deployer.address));
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
