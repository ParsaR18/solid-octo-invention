// src/utils/index.js
export { loadData, saveData, usePersistedState } from './storageUtils';
export { getTodayDate } from './getTodayDate';
export { generateNumericCode } from './generateNumericCode';
export { reindexArray } from './reindexArray';
export { calculateTotal } from './calculateTotal';
export { generateUniqueCode } from './generateUniqueCode';
export { loadCombinedData } from './loadCombinedData';

// Export Zustand Store
export { default as useAppStore } from '../store/useAppStore';