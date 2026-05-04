import type { FC } from 'react';

import { ExpandableRowContent, Tbody, Td, Tr } from '@patternfly/react-table';

import type { RowProps } from './types';

export const withTr = <T,>(
  Component: FC<RowProps<T>>,
  ExpandedComponent?: FC<RowProps<T>>,
): FC<RowProps<T>> => {
  const Enhanced = (props: RowProps<T>) => {
    const { isExpanded, length } = props;

    if (ExpandedComponent) {
      return (
        <Tbody isExpanded={isExpanded}>
          <Tr>
            <Component {...props} />
          </Tr>
          <Tr isExpanded={isExpanded}>
            <Td />
            <Td noPadding colSpan={length}>
              {isExpanded && (
                <ExpandableRowContent>
                  <ExpandedComponent {...props} />
                </ExpandableRowContent>
              )}
            </Td>
          </Tr>
        </Tbody>
      );
    }

    return (
      <Tbody>
        <Tr>
          <Component {...props} />
        </Tr>
      </Tbody>
    );
  };

  return Enhanced;
};
