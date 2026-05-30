import type { FC } from 'react';
import { TypeDetailsItem } from 'src/providers/details/components/DetailsSection/components/TypeDetailsItem';
import { URLDetailsItem } from 'src/providers/details/components/DetailsSection/components/URLDetailsItem';
import { useForkliftTranslation } from 'src/utils/i18n';

import CreatedAtDetailsItem from '@components/DetailItems/CreatedAtDetailItem';
import NameDetailsItem from '@components/DetailItems/NameDetailItem';
import NamespaceDetailsItem from '@components/DetailItems/NamespaceDetailItem';
import OwnerDetailsItem from '@components/DetailItems/OwnerDetailItem';
import { DescriptionList, DescriptionListGroup } from '@patternfly/react-core';

import type { DetailsSectionProps } from './utils/types';

const Ec2DetailsSection: FC<DetailsSectionProps> = ({ data }) => {
  const { t } = useForkliftTranslation();
  const { permissions, provider } = data;

  if (!provider || !permissions) {
    return null;
  }

  return (
    <DescriptionList
      columnModifier={{
        default: '2Col',
      }}
    >
      <DescriptionListGroup>
        <TypeDetailsItem resource={provider} />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <NameDetailsItem resource={provider} />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <NamespaceDetailsItem resource={provider} />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <URLDetailsItem
          resource={provider}
          canPatch={permissions.canPatch}
          helpContent={t('EC2 API endpoint URL derived from the selected AWS region')}
        />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <CreatedAtDetailsItem resource={provider} />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <OwnerDetailsItem resource={provider} />
      </DescriptionListGroup>
    </DescriptionList>
  );
};

export default Ec2DetailsSection;
