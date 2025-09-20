# Next.js Redux Template 🚀

A modern, scalable Next.js 15 template with Redux Toolkit, TypeScript, and domain-driven architecture.

## ✨ Features

- **Next.js 15** with App Router
- **Redux Toolkit** with TypeScript support
- **Domain-driven architecture** with dynamic reducer registration
- **Hot reducer replacement** for development
- **Tailwind CSS 4** for styling
- **ESLint** configuration
- **TypeScript** ready
- **Client-side state management** with typed hooks

## 🏗️ Architecture

This template implements a **Domain Registry Pattern** that allows for:

- **Dynamic reducer registration** - Add/remove domains at runtime
- **Micro-frontend ready** - Each domain can be independently managed
- **Hot reloading** - Reducers can be swapped without losing state
- **Type safety** - Full TypeScript support with typed hooks

### Store Structure

```
src/
├── shared/
│   └── store/
│       ├── registry.ts      # Domain registry and store factory
│       ├── hooks.ts         # Typed Redux hooks
│       └── StoreProvider.tsx # React Provider component
└── domains/                 # Your domain-specific code goes here
    └── [domain-name]/
        ├── slice.ts         # Redux slice
        ├── hooks.ts         # Domain-specific hooks
        └── components/      # Domain components
```

## 🚀 Quick Start

### 1. Clone or Use Template

```bash
# Clone the repository
git clone https://github.com/your-username/next-redux-template.git
cd next-redux-template

# Install dependencies
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your application.

### 3. Create Your First Domain

Create a new domain in `src/domains/`:

```typescript
// src/domains/counter/slice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { DomainRegistry } from "@/shared/store/registry";

interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});

// Register domain with the store
DomainRegistry.getInstance().registerDomain("counter", counterSlice.reducer);

export const { increment, decrement, incrementByAmount } = counterSlice.actions;
export type { CounterState };
```

### 4. Create Domain-Specific Hooks

```typescript
// src/domains/counter/hooks.ts
import { useDomainSelector } from "@/shared/store/hooks";
import type { CounterState } from "./slice";

export const useCounter = () => {
  return useDomainSelector("counter", (state: CounterState) => state.value);
};

export const useCounterState = () => {
  return useDomainSelector("counter", (state: CounterState) => state);
};
```

### 5. Use in Components

```tsx
// src/domains/counter/components/Counter.tsx
"use client";
import { useAppDispatch } from "@/shared/store/hooks";
import { useCounter } from "../hooks";
import { increment, decrement, incrementByAmount } from "../slice";

export default function Counter() {
  const count = useCounter();
  const dispatch = useAppDispatch();

  return (
    <div className="p-4 border rounded">
      <h2 className="text-xl font-bold mb-4">Counter: {count}</h2>
      <div className="space-x-2">
        <button
          onClick={() => dispatch(increment())}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          +
        </button>
        <button
          onClick={() => dispatch(decrement())}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          -
        </button>
        <button
          onClick={() => dispatch(incrementByAmount(5))}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          +5
        </button>
      </div>
    </div>
  );
}
```

## 🔧 Available Hooks

### Core Hooks

- `useAppDispatch()` - Typed dispatch hook
- `useAppSelector()` - Typed selector hook
- `useAppStore()` - Access to store instance

### Domain Hooks

- `useDomainSelector(domainName, selector)` - Select from specific domain state

## 📁 Project Structure

```
next-redux-template/
├── public/                  # Static assets
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout with StoreProvider
│   │   └── page.tsx         # Home page
│   ├── shared/              # Shared utilities
│   │   └── store/           # Redux store configuration
│   └── domains/             # Domain-specific code
├── eslint.config.mjs        # ESLint configuration
├── next.config.ts           # Next.js configuration
├── package.json             # Dependencies and scripts
├── postcss.config.mjs       # PostCSS configuration
├── tailwind.config.ts       # Tailwind CSS configuration
└── tsconfig.json            # TypeScript configuration
```

## 🎯 Best Practices

### Domain Organization

1. **One domain per business concern**
2. **Keep domains independent**
3. **Use domain-specific hooks**
4. **Register domains early in the application lifecycle**

### State Management

1. **Use Redux Toolkit's `createSlice`**
2. **Leverage Immer for immutable updates**
3. **Create typed selectors**
4. **Use middleware for side effects**

### Development Workflow

1. **Create domain structure first**
2. **Register reducer with domain registry**
3. **Create domain-specific hooks**
4. **Build components using typed hooks**

## 🔄 Dynamic Domain Management

### Register Domain

```typescript
import { DomainRegistry } from "@/shared/store/registry";

DomainRegistry.getInstance().registerDomain("myDomain", myReducer);
```

### Unregister Domain (Micro-frontend scenarios)

```typescript
DomainRegistry.getInstance().unregisterDomain("myDomain");
```

### Check Registered Domains

```typescript
const domains = DomainRegistry.getInstance().getDomains();
console.log("Registered domains:", domains);
```

## 🛠️ Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for environment-specific variables:

```env
# Example environment variables
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Tailwind CSS

The template uses Tailwind CSS 4. Configuration is in `tailwind.config.ts`.

### ESLint

ESLint is configured with Next.js recommended rules in `eslint.config.mjs`.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Redux Toolkit](https://redux-toolkit.js.org/) - The official Redux toolset
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/) - JavaScript with syntax for types

---

**Happy coding!** 🎉
