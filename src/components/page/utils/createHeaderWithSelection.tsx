import type { FC } from 'react';

import { Th, Tr } from '@patternfly/react-table';

import type { TableViewHeaderProps } from '../../common/TableView/types';

/** Adds empty <Th> columns to align header with row expand/select checkboxes. */
export const createHeaderWithSelection = <T,>({
  canSelect,
  header: HeaderComponent,
  isExpanded,
}: {
  header?: FC<TableViewHeaderProps<T>>;
  isExpanded?: (item: T) => boolean;
  canSelect?: boolean;
}) => {
  const HeaderWithSelection = ({ dataOnScreen, ...other }: TableViewHeaderProps<T>) => {
    return (
      <Tr>
        {isExpanded && <Th />}
        {HeaderComponent && <HeaderComponent {...{ ...other, canSelect, dataOnScreen }} />}
      </Tr>
    );
  };

  return HeaderWithSelection;
};
