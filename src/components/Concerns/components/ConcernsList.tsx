import type { FC } from 'react';

import type { Concern, V1beta1PlanStatusConditions } from '@forklift-ui/types';
import { Stack, StackItem } from '@patternfly/react-core';

import { getCategoryIcon } from '../utils/category';

const ConcernList: FC<{ concerns: Concern[]; conditions: V1beta1PlanStatusConditions[] }> = ({
  concerns,
  conditions,
}) => (
  <Stack>
    {concerns.map((concern) => (
      <StackItem key={concern.category} component={getCategoryIcon(concern.category)}>
        {concern.label}
      </StackItem>
    ))}
    {conditions.map((condition) => (
      <StackItem key={condition.category} component={getCategoryIcon(condition.category)}>
        {condition.message}
      </StackItem>
    ))}
  </Stack>
);

export default ConcernList;
