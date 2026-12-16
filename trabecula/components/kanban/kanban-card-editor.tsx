import { ReactNode, useState } from "react";
import {
  Button,
  Card,
  Checkbox,
  ColorPicker,
  Comp,
  ConfirmModal,
  Dropdown,
  DropdownOption,
  IconButton,
  Input,
  KanbanLabel,
  Modal,
  Text,
  View,
} from "trabecula/components";
import { colors } from "trabecula/utils/client";
import { KANBAN_PRIORITIES, KanbanPriority } from "trabecula/utils/common";
import { KANBAN_PRIORITY_META } from "./kanban-priorities";

const PRIORITY_OPTIONS: DropdownOption<KanbanPriority>[] = KANBAN_PRIORITIES.map((priority) => ({
  label: KANBAN_PRIORITY_META[priority].label,
  value: priority,
}));

export interface KanbanCardEditorProps {
  /** More sections below the labels, such as pickers for the items the card links. */
  children?: ReactNode;
  isLoading?: boolean;
  isNew?: boolean;
  /** The labels the card has. */
  labelIds: string[];
  /** The board's labels, which every card picks from. */
  labels: KanbanLabel[];
  notes: string;
  onAddLabel: () => void;
  onCancel: () => void;
  onChangeLabel: (id: string, changes: Partial<Omit<KanbanLabel, "id">>) => void;
  onDelete: () => Promise<boolean>;
  onRemoveLabel: (id: string) => void;
  onSave: () => void;
  priority?: KanbanPriority;
  setLabelIds: (labelIds: string[]) => void;
  setNotes: (notes: string) => void;
  setPriority?: (priority: KanbanPriority) => void;
  setTitle: (title: string) => void;
  title: string;
}

export const KanbanCardEditor = Comp(
  ({
    children,
    isLoading,
    isNew = false,
    labelIds,
    labels,
    notes,
    onAddLabel,
    onCancel,
    onChangeLabel,
    onDelete,
    onRemoveLabel,
    onSave,
    priority,
    setLabelIds,
    setNotes,
    setPriority,
    setTitle,
    title,
  }: KanbanCardEditorProps) => {
    const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);
    const [isConfirmRemoveLabelOpen, setIsConfirmRemoveLabelOpen] = useState(false);
    const [labelToRemove, setLabelToRemove] = useState<KanbanLabel>(null);

    const confirmRemoveLabel = async () => {
      onRemoveLabel(labelToRemove.id);
      return true;
    };

    const handleDelete = () => setIsConfirmDeleteOpen(true);

    const handleRemoveLabel = (label: KanbanLabel) => {
      setLabelToRemove(label);
      setIsConfirmRemoveLabelOpen(true);
    };

    const toggleLabel = (id: string, isChecked: boolean) =>
      setLabelIds(isChecked ? [...labelIds, id] : labelIds.filter((labelId) => labelId !== id));

    return (
      <Modal.Container isLoading={isLoading} onClose={onCancel} height="auto" width="64rem">
        <Modal.Header>
          <Text preset="title">{isNew ? "Add Card" : "Edit Card"}</Text>
        </Modal.Header>

        <Modal.Content>
          <View row align="flex-start" spacing="0.5rem">
            <View column flex={2} minWidth={0}>
              <Input
                placeholder="Title"
                value={title}
                setValue={setTitle}
                borders={{ bottom: "none" }}
                borderRadiuses={{ bottom: 0 }}
                autoFocus
              />

              <Input
                placeholder="Notes"
                value={notes}
                setValue={setNotes}
                borderRadiuses={{ top: 0 }}
                multiline
                minRows={12}
              />
            </View>

            <View column flex={1} minWidth={0} spacing="0.5rem">
              {setPriority && (
                <Card header="Priority">
                  <Dropdown
                    options={PRIORITY_OPTIONS}
                    value={priority}
                    setValue={setPriority}
                    dense
                  />
                </Card>
              )}

              <Card header="Labels" spacing="0.3rem">
                {labels.map((label) => (
                  <View key={label.id} row align="center" spacing="0.5rem">
                    <Checkbox
                      checked={labelIds.includes(label.id)}
                      setChecked={(isChecked) => toggleLabel(label.id, isChecked)}
                      flex="none"
                      width="auto"
                    />

                    <Input
                      value={label.label}
                      setValue={(value) => onChangeLabel(label.id, { label: value })}
                      dense
                    />

                    <ColorPicker
                      value={label.color}
                      setValue={(color) => onChangeLabel(label.id, { color })}
                      swatches={colors.swatches}
                      dense
                    />

                    <IconButton
                      name="Delete"
                      tooltip="Remove Label"
                      onClick={() => handleRemoveLabel(label)}
                    />
                  </View>
                ))}

                <Button text="Add Label" icon="Add" onClick={onAddLabel} />
              </Card>

              {children}
            </View>
          </View>
        </Modal.Content>

        <Modal.Footer>
          {!isNew && (
            <Button text="Delete" icon="Delete" onClick={handleDelete} color={colors.custom.red} />
          )}

          <Button text="Cancel" icon="Close" onClick={onCancel} />

          <Button text="Save" icon="Save" onClick={onSave} disabled={!title.trim()} />
        </Modal.Footer>

        {isConfirmDeleteOpen && (
          <ConfirmModal
            headerText="Delete Card"
            subText="Delete this card?"
            onConfirm={onDelete}
            setVisible={setIsConfirmDeleteOpen}
          />
        )}

        {isConfirmRemoveLabelOpen && (
          <ConfirmModal
            headerText="Remove Label"
            subText={`Remove ${labelToRemove.label} from every card?`}
            confirmText="Remove"
            onConfirm={confirmRemoveLabel}
            setVisible={setIsConfirmRemoveLabelOpen}
          />
        )}
      </Modal.Container>
    );
  },
);
