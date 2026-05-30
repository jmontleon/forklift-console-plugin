import type { FC } from 'react';

import { nameColumn } from '@components/VsphereFoldersTable/utils/constants';
import type { FolderRow } from '@components/VsphereFoldersTable/utils/types';
import { Tbody, Td } from '@patternfly/react-table';

import FolderNameCell from './FolderNameCell';

type FolderTreeRowProps = {
  row: FolderRow;
  groupVMCountByFolder: Map<string, number>;
};

const FolderTreeRow: FC<FolderTreeRowProps> = ({ groupVMCountByFolder, row }) => {
  return (
    <Tbody data-testid={row.key} key={row.key}>
      <Td treeRow={row.treeRow} dataLabel={nameColumn.label} data-testid={`${row.key}-expand-cell`}>
        <FolderNameCell row={row} vmCount={groupVMCountByFolder.get(row.folderName) ?? 0} />
      </Td>
    </Tbody>
  );
};

export default FolderTreeRow;
