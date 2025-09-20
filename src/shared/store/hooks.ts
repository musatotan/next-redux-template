import { useDispatch, useSelector, useStore } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux";
import type { RootState, AppDispatch, AppStore } from "./registry";

// Typed hooks - usable by every domain
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const useAppStore: () => AppStore = useStore;

// Domain-specific selector helper
export const useDomainSelector = <T>(
  domainName: string,
  selector: (domainState: unknown) => T
): T => {
  return useAppSelector((state) => {
    const domainState = (state as Record<string, unknown>)[domainName];
    if (!domainState) {
      throw new Error(`Domain "${domainName}" not registered in store`);
    }
    return selector(domainState);
  });
};
