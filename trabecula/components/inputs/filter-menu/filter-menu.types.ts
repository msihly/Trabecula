export type FilterStore = {
  applySavedSearch: (id: string) => any;
  deleteSavedSearch: (id?: string) => Promise<any>;
  hasChanges: boolean;
  isDeleteModalOpen: boolean;
  isLoading: boolean;
  isSaveModalOpen: boolean;
  loadFiltered: (options?: { noCache?: boolean; page?: number }) => Promise<any>;
  loadSavedSearches: () => Promise<any>;
  reset: () => any;
  saveSavedSearch: (label: string) => Promise<any>;
  savedSearches: Array<{ id: string; label: string }>;
  selectedSavedSearchId: string;
  setIsDeleteModalOpen: (value: boolean) => any;
  setIsSaveModalOpen: (value: boolean) => any;
  setPageCount: (count: number) => any;
  setSortValue: (val: { isDesc: boolean; key: string }) => any;
  sortValue: { isDesc: boolean; key: string };
};
