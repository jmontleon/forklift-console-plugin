import {
  type Dispatch,
  type FC,
  type MouseEvent as ReactMouseEvent,
  type SetStateAction,
  useState,
} from 'react';

import { FormGroup, Select as PfSelect, SelectList, SelectOption } from '@patternfly/react-core';
import { useForkliftTranslation } from '@utils/i18n';
import selectToggle from '@utils/selectToggle';

import { AFFINITY_TYPE_LABELS } from './utils/constants';
import type { AffinityRowData, AffinityType } from './utils/types';

type AffinityTypeSelectProps = {
  focusedAffinity: AffinityRowData;
  setFocusedAffinity: Dispatch<SetStateAction<AffinityRowData>>;
};

const AffinityTypeSelect: FC<AffinityTypeSelectProps> = ({
  focusedAffinity,
  setFocusedAffinity,
}) => {
  const { t } = useForkliftTranslation();

  const [isOpen, setIsOpen] = useState(false);

  const handleChange = (event: ReactMouseEvent | undefined, value: string | number | undefined) => {
    event?.preventDefault();
    setFocusedAffinity({ ...focusedAffinity, type: value as AffinityType });
    setIsOpen(false);
  };

  const onToggle = () => {
    setIsOpen((prevIsOpen) => !prevIsOpen);
  };
  return (
    <FormGroup fieldId="type" isRequired label={t('Type')}>
      <PfSelect
        toggle={selectToggle({
          isExpanded: isOpen,
          onClick: onToggle,
          selected: AFFINITY_TYPE_LABELS[focusedAffinity?.type],
          testId: 'affinity-type-select',
        })}
        isOpen={isOpen}
        onSelect={handleChange}
        popperProps={{ appendTo: 'inline' as unknown as HTMLElement }}
        selected={focusedAffinity?.type}
      >
        <SelectList>
          {Object.entries(AFFINITY_TYPE_LABELS).map(([key, value]) => (
            <SelectOption key={key} value={key}>
              {value}
            </SelectOption>
          ))}
        </SelectList>
      </PfSelect>
    </FormGroup>
  );
};

export default AffinityTypeSelect;
