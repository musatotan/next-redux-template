import { configureStore, combineReducers } from "@reduxjs/toolkit";
import type { Reducer } from "@reduxjs/toolkit";

// Domain Registry - Each domain registers its own reducer
export class DomainRegistry {
  private static instance: DomainRegistry;
  private reducers: Record<string, Reducer> = {};
  private listeners: Array<() => void> = [];

  static getInstance(): DomainRegistry {
    if (!DomainRegistry.instance) {
      DomainRegistry.instance = new DomainRegistry();
    }
    return DomainRegistry.instance;
  }

  // Domain registers its own reducer
  registerDomain(domainName: string, reducer: Reducer) {
    console.log(`📦 Domain registered: ${domainName}`);
    this.reducers[domainName] = reducer;
    this.notifyListeners();
  }

  // Domain can be unloaded (micro-frontend unload)
  unregisterDomain(domainName: string) {
    console.log(`🗑️  Domain unregistered: ${domainName}`);
    delete this.reducers[domainName];
    this.notifyListeners();
  }

  getCombinedReducer() {
    // If no domains are registered, provide a default reducer
    if (Object.keys(this.reducers).length === 0) {
      return combineReducers({
        _app: (state = { initialized: true }) => state,
      } as Record<string, Reducer>);
    }
    return combineReducers(this.reducers);
  }

  // Store hotswap listener
  addListener(listener: () => void) {
    this.listeners.push(listener);
  }

  private notifyListeners() {
    this.listeners.forEach((listener) => listener());
  }

  getDomains() {
    return Object.keys(this.reducers);
  }
}

// Store factory - with hot reloading support
export const createAppStore = () => {
  const registry = DomainRegistry.getInstance();

  const store = configureStore({
    reducer: registry.getCombinedReducer(),
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          // Domain-specific serialization rules
          ignoredActions: ["domain/*/persist"],
        },
      }),
    devTools: process.env.NODE_ENV !== "production" && {
      name: "Next Redux Template Store",
      trace: true,
    },
  });

  // Hot reducer replacement
  registry.addListener(() => {
    store.replaceReducer(registry.getCombinedReducer());
  });

  return store;
};

export type AppStore = ReturnType<typeof createAppStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
