import type { FC } from 'react';

import CreatedAtDetailsItem from '@components/DetailItems/CreatedAtDetailItem';
import NameDetailsItem from '@components/DetailItems/NameDetailItem';
import NamespaceDetailsItem from '@components/DetailItems/NamespaceDetailItem';
import OwnerDetailsItem from '@components/DetailItems/OwnerDetailItem';
import type { V1beta1NetworkMap } from '@forklift-ui/types';
import { DescriptionList, DescriptionListGroup } from '@patternfly/react-core';

type DetailsSectionProps = {
  obj: V1beta1NetworkMap;
};

const DetailsSection: FC<DetailsSectionProps> = ({ obj }) => {
  return (
    <DescriptionList
      columnModifier={{
        default: '1Col',
      }}
    >
      <DescriptionListGroup>
        <NameDetailsItem resource={obj} />
      </DescriptionListGroup>

      <DescriptionListGroup>
        <NamespaceDetailsItem resource={obj} />
      </DescriptionListGroup>

      <DescriptionListGroup>
        <CreatedAtDetailsItem resource={obj} />
      </DescriptionListGroup>

      <DescriptionListGroup>
        <OwnerDetailsItem resource={obj} />
      </DescriptionListGroup>
    </DescriptionList>
  );
};

export default DetailsSection;
