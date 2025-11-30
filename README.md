# Ethereum Crowdfunding Market

A decentralized crowdfunding platform built on Ethereum blockchain using Next.js and Hardhat. This DApp enables users to create fundraising campaigns and receive donations directly through smart contracts without intermediaries.

## Architecture

### Smart Contract

The platform uses a single Solidity smart contract deployed on Ethereum that manages all crowdfunding operations:

**Contract:** `CrowdFunding.sol` (Solidity ^0.8.9)

**Core Data Structure:**

```solidity
struct Campaign {
    address owner;
    string title;
    string description;
    uint256 target;
    uint256 deadline;
    uint256 amountCollected;
    address[] donators;
    uint256[] donations;
}
```

**Key Functions:**

- `createCampaign()`: Creates new campaign with deadline validation
- `donateToCampaign()`: Accepts ETH donations and transfers directly to campaign owner
- `getDonators()`: Returns list of donors and donation amounts
- `getCampaigns()`: Retrieves all active campaigns

### Frontend Stack

- **Next.js 16.0.0**: React framework with server-side rendering
- **React 19.2.0**: UI component library
- **Ethers.js v6**: Ethereum blockchain interaction
- **Web3Modal**: Multi-wallet connection support (MetaMask, WalletConnect, etc.)
- **Tailwind CSS**: Utility-first styling
- **Context API**: Global state management for wallet and contract data

### Development Environment

- **Hardhat 2.26.3**: Ethereum development environment
- **Solidity 0.8.28**: Smart contract compilation
- **Hardhat Toolbox**: Testing, deployment, and verification tools
- **TypeChain**: TypeScript bindings for smart contracts
- **Gas Reporter**: Transaction cost analysis
- **Solidity Coverage**: Test coverage reporting

## Technical Features

### Blockchain Integration

- Direct blockchain interaction using Ethers.js v6
- JsonRpcProvider for read operations (http://127.0.0.1:8545)
- BrowserProvider with signer for write operations
- Automatic Wei/Ether conversion using `parseUnits` and `formatUnits`

### Smart Contract Security

- Deadline validation to prevent past-dated campaigns
- Direct fund transfer to campaign owner using low-level call
- No fund custody by contract (reduces attack surface)
- Immutable campaign records with transparent donation tracking

### State Management

React Context Provider managing:

- Connected wallet address
- Campaign creation and retrieval
- User-specific campaign filtering
- Donation processing with automatic page reload

## Setup Instructions

### Prerequisites

- Node.js >= 16.x
- MetaMask or compatible Web3 wallet
- Git

### Installation

```bash
git clone https://github.com/victorjhp/Ethereum_CrowdFunding_Market.git
cd Ethereum_CrowdFunding_Market
npm install
```

### Local Deployment

Start Hardhat local blockchain:

```bash
npx hardhat node
```

Deploy smart contract (new terminal):

```bash
npx hardhat run scripts/deploy.js --network localhost
```

Update contract address in `Context/constants.js` with deployed address.

Run development server:

```bash
npm run dev
```

Access application at `http://localhost:3000`

## Testing

Run contract tests:

```bash
npx hardhat test
```

Generate coverage report:

```bash
npx hardhat coverage
```

## Project Structure

```
├── contracts/          # Solidity smart contracts
├── scripts/           # Deployment scripts
├── test/              # Contract unit tests
├── Context/           # React Context and contract interaction
├── Components/        # React UI components
├── pages/             # Next.js pages
├── public/            # Static assets
└── styles/            # Global styles
```

## Network Configuration

Currently configured for local Hardhat network. To deploy on testnets/mainnet, update `hardhat.config.js`:

```javascript
networks: {
  sepolia: {
    url: process.env.SEPOLIA_RPC_URL,
    accounts: [process.env.PRIVATE_KEY]
  }
}
```
