import { ReactNode, useState } from "react";
import {
  Button,
  Checkbox,
  ColorPicker,
  Comp,
  ConfirmModal,
  HeaderWrapper,
  IconButton,
  Input,
  KanbanLabel,
  Modal,
  Text,
  View,
} from "trabecula/components";
import { colors } from "trabecula/utils/client";

export interface KanbanCardEditorProps {
  /** More fields below the labels, such as pickers for the items the card links. */
  children?: ReactNode;
  isLoading?: boolean;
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
  setLabelIds: (labelIds: string[]) => void;
  setNotes: (notes: string) => void;
  setTitle: (title: string) => void;
  title: string;
}

/**
 * Edits a card's title, notes, and labels, which the caller keeps until Save or Cancel.
 * The board's labels are added, renamed, recolored, and removed here too, applying to every card as they change.
 */
export const KanbanCardEditor = Comp(
  ({
    children,
    isLoading,
    labelIds,
    labels,
    notes,
    onAddLabel,
    onCancel,
    onChangeLabel,
    onDelete,
    onRemoveLabel,
    onSave,
    setLabelIds,
    setNotes,
    setTitle,
    title,
  }: KanbanCardEditorProps) => {
    const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);

    const handleDelete = () => setIsConfirmDeleteOpen(true);

    const toggleLabel = (id: string, isChecked: boolean) =>
      setLabelIds(isChecked ? [...labelIds, id] : labelIds.filter((labelId) => labelId !== id));

    return (
      <Modal.Container isLoading={isLoading} onClose={onCancel} height="80%" width="40rem">
        <Modal.Header>
          <Text preset="title">{"Kanban Card"}</Text>
        </Modal.Header>

        <Modal.Content>
          <Input header="Title" value={title} setValue={setTitle} autoFocus />

          <Input header="Notes" value={notes} setValue={setNotes} multiline minRows={4} />

          <HeaderWrapper
            header="Labels"
            column
            flex="none"
            spacing="0.3rem"
            padding={{ all: "0.3rem" }}
          >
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
                  onClick={() => onRemoveLabel(label.id)}
                />
              </View>
            ))}

            <Button text="Add Label" icon="Add" onClick={onAddLabel} />
          </HeaderWrapper>

          {children}
        </Modal.Content>

        <Modal.Footer>
          <Button text="Delete" icon="Delete" onClick={handleDelete} color={colors.custom.red} />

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
      </Modal.Container>
    );
  },
);
