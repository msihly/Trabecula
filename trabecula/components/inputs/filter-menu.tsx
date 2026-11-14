import { ReactNode, useEffect, useState } from "react";
import {
  AutoComplete,
  AutoCompleteProps,
  Button,
  ButtonProps,
  Comp,
  ConfirmModal,
  Divider,
  Icon,
  Input,
  MenuButton,
  MenuButtonProps,
  Modal,
  SortMenu,
  SortMenuProps,
  Text,
  View,
  ViewProps,
} from "trabecula/components";
import { colors, makeClasses } from "trabecula/utils/client";

type FilterStore = {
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

export interface FilterMenuProps extends Omit<ButtonProps, "onChange" | "value"> {
  children: ReactNode | ReactNode[];
  menuProps?: Partial<MenuButtonProps>;
  resetFn?: () => void;
  /** Replaces loading the store's results, for menus whose filter applies elsewhere. */
  searchFn?: () => void;
  sortOptions: SortMenuProps["rows"];
  store: FilterStore;
  viewProps?: ViewProps;
}

export const FilterMenu = Comp(
  ({
    children,
    color,
    menuProps = {},
    resetFn,
    searchFn,
    sortOptions,
    store,
    viewProps = {},
    ...buttonProps
  }: FilterMenuProps) => {
    const { css } = useClasses(null);

    const hasSavedSearchApi =
      !!store.applySavedSearch &&
      !!store.deleteSavedSearch &&
      !!store.loadSavedSearches &&
      !!store.saveSavedSearch;

    const handleReset = () => {
      if (resetFn) resetFn();
      else store.reset();

      handleSearch();
    };

    const handleSearch = () => {
      if (searchFn) searchFn();
      else {
        store.setPageCount(1);
        store.loadFiltered({ noCache: true, page: 1 });
      }
    };

    /** Searching from the menu closes it, so the results show. */
    const handleSearchClick = (onClose: () => void) => {
      onClose();
      handleSearch();
    };

    // The icon's own margins widen the left side, which the extra right padding balances.
    const renderButton = (onOpen: (event: React.MouseEvent<HTMLButtonElement>) => void) => (
      <View display="inline-flex" position="relative" flex="none">
        <Button
          {...buttonProps}
          onClick={onOpen}
          color={color}
          justify="space-between"
          padding={{ left: "0.5em", right: "0.7em" }}
          text={
            <View row align="center" spacing="0.5rem">
              <Icon name="FilterAlt" size="1.15em" />

              <Text>{"Filter"}</Text>
            </View>
          }
        />

        {store.hasChanges && <View className={css.badge} />}
      </View>
    );

    return (
      <MenuButton button={renderButton} {...menuProps}>
        {(onClose) => (
          <View column padding={{ all: "0.5rem" }} spacing="0.5rem" overflow="auto" {...viewProps}>
            <View row spacing="0.5rem" width="100%">
              <Button
                icon="Search"
                onClick={() => handleSearchClick(onClose)}
                disabled={store.isLoading}
                color={store.hasChanges ? colors.custom.purple : colors.custom.blue}
              />

              <Button
                icon="Refresh"
                onClick={handleReset}
                disabled={store.isLoading}
                colorOnHover={colors.custom.red}
              />

              <SortMenu
                rows={sortOptions}
                value={store.sortValue}
                setValue={store.setSortValue}
                width="9rem"
              />

              {hasSavedSearchApi && (
                <>
                  <Divider orientation="vertical" />

                  <SavedSearchMenu store={store} searchFn={searchFn} />
                </>
              )}
            </View>

            {children}
          </View>
        )}
      </MenuButton>
    );
  },
);

/** Marks filters with changes that haven't been searched yet. */
const useClasses = makeClasses({
  badge: {
    position: "absolute",
    top: 0,
    right: 0,
    transform: "translate(50%, -50%)",
    height: 10,
    width: 10,
    borderRadius: "50%",
    backgroundColor: colors.custom.purple,
    pointerEvents: "none",
    zIndex: 1,
  },
});

interface SavedSearchMenuProps {
  searchFn?: () => void;
  store: FilterStore;
}

const SavedSearchMenu = Comp(({ searchFn, store }: SavedSearchMenuProps) => {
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

interface SavedSearchModalProps {
  label: string;
  onClose: () => void;
  onSave: () => Promise<void>;
  setLabel: (value: string) => void;
}

const SavedSearchModal = Comp(({ label, onClose, onSave, setLabel }: SavedSearchModalProps) => (
  <Modal.Container onClose={onClose} width="24rem">
    <Modal.Header>
      <Text preset="title">{"Save Search"}</Text>
    </Modal.Header>

    <Modal.Content spacing="0.5rem" dividers={false}>
      <Input header="Label" value={label} setValue={setLabel} autoFocus />
    </Modal.Content>

    <Modal.Footer>
      <Button text="Cancel" icon="Close" onClick={onClose} />

      <Button
        text="Save"
        icon="Save"
        onClick={onSave}
        disabled={!label.trim()}
        color={colors.custom.green}
      />
    </Modal.Footer>
  </Modal.Container>
));
