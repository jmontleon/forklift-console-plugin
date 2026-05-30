import { Th, Tr } from '@patternfly/react-table';

import { buildSort } from './sort';
import type { TableViewHeaderProps } from './types';

const DefaultSelectHeader = <T,>({
  activeSort,
  canSelect,
  setActiveSort,
  visibleColumns,
}: TableViewHeaderProps<T>) => {
  return (
    <Tr>
      {canSelect && <Th screenReaderText="Row select" />}
      {visibleColumns.map(({ info, label, resourceFieldId, sortable, testId }, columnIndex) => (
        <Th
          key={resourceFieldId}
          sort={
            sortable
              ? buildSort({
                  activeSort,
                  columnIndex,
                  resourceFields: visibleColumns,
                  setActiveSort,
                })
              : undefined
          }
          info={info}
          data-testid={testId}
        >
          {label}
        </Th>
      ))}
    </Tr>
  );
};

export default DefaultSelectHeader;
