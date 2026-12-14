import { Button, Comp, Input, Modal, Text } from "trabecula/components";
import { colors } from "trabecula/utils/client";

interface SavedSearchModalProps {
  label: string;
  onClose: () => void;
  onSave: () => Promise<void>;
  setLabel: (value: string) => void;
}

export const SavedSearchModal = Comp(
  ({ label, onClose, onSave, setLabel }: SavedSearchModalProps) => (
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
  ),
);
