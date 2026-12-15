import { ReactNode } from "react";
import {
  Button,
  ButtonProps,
  Comp,
  Divider,
  Icon,
  MenuButton,
  MenuButtonProps,
  SortMenu,
  SortMenuProps,
  Text,
  View,
  ViewProps,
} from "trabecula/components";
import { colors, makeClasses } from "trabecula/utils/client";
import { FilterStore } from "./filter-menu/filter-menu.types";
import { SavedSearchMenu } from "./filter-menu/saved-search-menu";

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

    const handleSearchClick = (onClose: () => void) => {
      onClose();
      handleSearch();
    };

    const renderButton = (
      onOpen: (event: React.MouseEvent<HTMLButtonElement>) => void,
      setAnchorRef: (element: HTMLElement) => void,
    ) => (
      <View ref={setAnchorRef} display="inline-flex" position="relative" flex="none">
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
