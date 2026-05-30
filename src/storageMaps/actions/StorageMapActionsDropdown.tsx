import { type FC, type MouseEvent, type Ref, useState } from 'react';
import { useForkliftTranslation } from 'src/utils/i18n';

import {
  Dropdown,
  type DropdownItemProps,
  DropdownList,
  Flex,
  FlexItem,
  MenuToggle,
  type MenuToggleElement,
} from '@patternfly/react-core';
import { EllipsisVIcon } from '@patternfly/react-icons';

import type { CellProps } from '../list/components/CellProps';

import { StorageMapActionsDropdownItems } from './StorageMapActionsDropdownItems';

import './StorageMapActionsDropdown.style.css';

const StorageMapActionsKebabDropdown: FC<StorageMapActionsDropdownProps> = ({ data, isKebab }) => {
  const { t } = useForkliftTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const onToggleClick = () => {
    setIsOpen((value) => !value);
  };

  const onSelect = (_event: MouseEvent | undefined, _value: DropdownItemProps['value']) => {
    setIsOpen(false);
  };

  return (
    <Dropdown
      className={isKebab ? undefined : 'forklift-dropdown pf-c-menu-toggle'}
      isOpen={isOpen}
      onOpenChange={setIsOpen}
      onSelect={onSelect}
      toggle={(toggleRef: Ref<MenuToggleElement>) => (
        <MenuToggle
          ref={toggleRef}
          onClick={onToggleClick}
          isExpanded={isOpen}
          variant={isKebab ? 'plain' : 'default'}
          {...(isKebab && { icon: <EllipsisVIcon /> })}
        >
          {isKebab ? undefined : t('Actions')}
        </MenuToggle>
      )}
      shouldFocusToggleOnSelect
      popperProps={{
        position: 'right',
      }}
    >
      <DropdownList>
        <StorageMapActionsDropdownItems data={data} />
      </DropdownList>
    </Dropdown>
  );
};

export const StorageMapActionsDropdown: FC<StorageMapActionsDropdownProps> = (props) => (
  <Flex flex={{ default: 'flex_3' }} flexWrap={{ default: 'nowrap' }}>
    <FlexItem grow={{ default: 'grow' }} />
    <FlexItem align={{ default: 'alignRight' }}>
      <StorageMapActionsKebabDropdown {...props} />
    </FlexItem>
  </Flex>
);

type StorageMapActionsDropdownProps = {
  isKebab?: boolean;
} & CellProps;
