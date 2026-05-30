import type { FC } from 'react';

import { Stack, StackItem } from '@patternfly/react-core';
import { ForkliftTrans } from '@utils/i18n';

type TargetProjectEmptyStateProps = {
  targetProviderName: string;
  error?: Error | null;
};
const TargetProjectEmptyState: FC<TargetProjectEmptyStateProps> = ({
  error,
  targetProviderName,
}) => {
  if (error?.message) {
    return (
      <ForkliftTrans>
        <Stack hasGutter>
          <StackItem component={<>An error occurred while fetching target projects for target provider{' '}<strong>{targetProviderName}</strong>.</>} />
          <StackItem component={error.message} />
        </Stack>
      </ForkliftTrans>
    );
  }

  return (
    <ForkliftTrans>
      <Stack hasGutter>
        <StackItem component={<>Target provider <strong>{targetProviderName}</strong> does not have network mappings available in any existing projects.</>} />
        <StackItem component="Create a project or select a different target provider." />
      </Stack>
    </ForkliftTrans>
  );
};

export default TargetProjectEmptyState;
