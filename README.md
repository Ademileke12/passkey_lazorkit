# Lazorkit SDK Integration Starter Kit

A clean, opinionated Vite + React starter template demonstrating Lazorkit SDK integration through a working passkey-based wallet with gasless USDC transfers on Solana Devnet.

## 🎯 Purpose

This starter kit is designed for developers who want to understand real-world SDK usage patterns without wading through production bloat. The UI prioritizes clarity and developer education over polish — think **technical documentation brought to life**.

## ✨ Features

- **Passkey Authentication** - Create wallets using WebAuthn (biometric/PIN) without seed phrases
- **Gasless Transfers** - Send USDC on Solana Devnet without paying gas fees
- **Session Persistence** - Automatic reconnection on page refresh
- **Transaction Log** - Real-time feed of SDK calls with collapsible JSON payloads
- **Code Examples** - Inline snippets showing exact SDK implementation
- **Interactive Tutorials** - Step-by-step guides with UI highlighting

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Modern browser with WebAuthn support

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🏗️ Architecture

### Component Structure

```
src/
├── components/
│   ├── StatusBanner.tsx          # Connection status & network info
│   ├── TutorialSidebar.tsx       # Interactive tutorial navigation
│   ├── AuthenticationPanel.tsx   # Passkey wallet creation
│   ├── WalletDashboard.tsx       # Address & balance display
│   ├── TransferInterface.tsx     # Gasless USDC transfer form
│   ├── TransactionLog.tsx        # Real-time SDK activity feed
│   ├── CodeSnippetViewer.tsx     # Collapsible code examples
│   └── home.tsx                  # Main application container
```

### Design System

**Color Palette:**
- Background: Deep charcoal (`#0D1117`)
- Surface: Elevated panels (`#161B22`)
- Primary: Electric cyan (`#58A6FF`)
- Warning: Warm amber (`#F0B429`)
- Error: Soft red (`#F85149`)

**Typography:**
- Headings: Space Grotesk (700)
- Body: Inter (400/500)
- Code: JetBrains Mono (400/600)

## 🎓 Tutorial Flow

1. **Passkey Setup** - Create a wallet using browser biometrics
2. **Gasless Transfer** - Send USDC without paying fees
3. **Session Management** - Experience automatic reconnection

## 🔧 Key Interactions

### Creating a Wallet
```typescript
const wallet = await sdk.auth.createWalletWithPasskey({
  username: 'user@example.com',
  displayName: 'User Name'
});
```

### Gasless Transfer
```typescript
const tx = await sdk.transfer.sendUSDC({
  recipient: 'recipient_address',
  amount: 10.00,
  gasless: true
});
```

### Session Persistence
```typescript
const session = await sdk.auth.getSession();
if (session) {
  console.log('Session restored:', session.wallet.address);
}
```

## 📦 Tech Stack

- **Framework:** Vite + React 18
- **Styling:** Tailwind CSS + shadcn/ui
- **Icons:** Lucide React
- **Animations:** Framer Motion + Canvas Confetti
- **Type Safety:** TypeScript

## 🎨 Design Philosophy

This isn't a consumer app — it's a teaching tool. Every visual decision reinforces clarity and reduces cognitive load for developers learning a new SDK. We prioritize:

- Scannable hierarchy
- Obvious interaction affordances
- Inline education over aesthetic flourishes
- Terminal-inspired aesthetics for technical credibility

## 📝 License

MIT

## 🤝 Contributing

This is a starter template. Fork it, customize it, make it your own!

---

Built with ❤️ for developers learning Lazorkit SDK
