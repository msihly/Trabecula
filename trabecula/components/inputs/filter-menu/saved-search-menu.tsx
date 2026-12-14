import { useEffect, useState } from "react";
import { AutoComplete, AutoCompleteProps, Button, Comp, ConfirmModal } from "trabecula/components";
import { colors } from "trabecula/utils/client";
import { FilterStore } from "./filter-menu.types";
import { SavedSearchModal } from "./saved-search-modal";

interface SavedSearchMenuProps {
  searchFn?: () => void;
  store: FilterStore;
}

export const SavedSearchMenu = Comp(({ searchFn, store }: SavedSearchMenuProps) => {
  const [inputValue, setInputValue] = useState("");
  const [label, setLabel] = useState("");

  const activeSearch = store.savedSearches.find((s) => s.id === store.selectedSavedSearchId);
  const options = store.savedSearches.map((savedSearch) => ({
    label: savedSearch.label,
    value: savedSearch.id,
  }));

  useEffect(() => {
    store.loadSavedSearches();
  }, [store]);

  useEffect(() => {
    setInputValue(activeSearch?.label ?? "");
  }, [activeSearch?.id, activeSearch?.label]);

  const handleDelete = async () => {
    await store.deleteSavedSearch(store.selectedSavedSearchId);

    return true;
  };

  const handleEdit = () => {
    setLabel(activeSearch?.label ?? "");
    store.setIsSaveModalOpen(true);
  };

  const handleSave = () => store.saveSavedSearch(label);

  const handleInputChange: AutoCompleteProps["onInputChange"] = (_, value, reason) => {
    if (value === "" && reason === "reset") return;

    setInputValue(value);
  };

  const handleSelect: AutoCompleteProps["onChange"] = async (_, option) => {
    if (!option) return;

    await store.applySavedSearch(option.value);
    searchFn?.();
  };

  return (
    <>
      <AutoComplete
        options={options}
        inputValue={inputValue}
        isOptionEqualToValue={(option, value) => option.value === value.value}
        onChange={handleSelect}
        onInputChange={handleInputChange}
        inputProps={{
          height: "1em",
          placeholder: "Saved Searches",
          width: "100%",
        }}
      />

      <Button
        icon="Save"
        onClick={handleEdit}
        disabled={store.isLoading}
        colorOnHover={colors.custom.blue}
      />

      <Button
        icon="Delete"
        onClick={() => store.setIsDeleteModalOpen(true)}
        disabled={store.isLoading || !store.selectedSavedSearchId}
        colorOnHover={colors.custom.red}
      />

      {store.isDeleteModalOpen && (
        <ConfirmModal
          subText={`Delete saved search "${activeSearch?.label ?? "Selected Search"}"?`}
          setVisible={store.setIsDeleteModalOpen}
          onConfirm={handleDelete}
        />
      )}

      {store.isSaveModalOpen && (
        <SavedSearchModal
          label={label}
          onClose={() => store.setIsSaveModalOpen(false)}
          onSave={handleSave}
          setLabel={setLabel}
        />
      )}
    </>
  );
});
