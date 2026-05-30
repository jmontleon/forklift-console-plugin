import type { FC } from 'react';

import type { FolderRow } from '@components/VsphereFoldersTable/utils/types';
import { Label, Split, SplitItem } from '@patternfly/react-core';

type FolderNameCellProps = { row: FolderRow; vmCount: number };

const FolderNameCell: FC<FolderNameCellProps> = ({ row, vmCount }) => {
  return (
    <Split hasGutter>
      <SplitItem component={row.folderName} />
      <SplitItem
        component={
          <Label isCompact data-testid={`folder-${row.folderName}-vm-count`}>
            {vmCount} VMs
          </Label>
        }
      />
    </Split>
  );
};

export default FolderNameCell;
