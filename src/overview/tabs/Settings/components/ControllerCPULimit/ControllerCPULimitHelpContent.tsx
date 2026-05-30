import type { FC } from 'react';

import { Stack, StackItem } from '@patternfly/react-core';
import { useForkliftTranslation } from '@utils/i18n';
import { MTV_SETTINGS } from '@utils/links';

const ControllerCPULimitHelpContent: FC = () => {
  const { t } = useForkliftTranslation();
  return (
    <Stack hasGutter>
      <StackItem
        component={t(
          'Defines the CPU limits allocated to the main container in the controller pod. The default value is 500 milliCPU.',
        )}
      />
      <StackItem
        component={
          <a href={MTV_SETTINGS} target="_blank" rel="noreferrer">
            Learn more
          </a>
        }
      />
    </Stack>
  );
};

export default ControllerCPULimitHelpContent;
