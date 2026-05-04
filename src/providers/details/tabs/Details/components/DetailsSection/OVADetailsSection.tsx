import type { FC } from 'react';
import { TypeDetailsItem } from 'src/modules/Providers/views/details/components/DetailsSection/components/TypeDetailsItem';
import { URLDetailsItem } from 'src/modules/Providers/views/details/components/DetailsSection/components/URLDetailsItem';
import { useForkliftTranslation } from 'src/utils/i18n';

import CreatedAtDetailsItem from '@components/DetailItems/CreatedAtDetailItem';
import NameDetailsItem from '@components/DetailItems/NameDetailItem';
import NamespaceDetailsItem from '@components/DetailItems/NamespaceDetailItem';
import OwnerDetailsItem from '@components/DetailItems/OwnerDetailItem';
import { DescriptionList, DescriptionListGroup } from '@patternfly/react-core';

import type { DetailsSectionProps } from './utils/types';

const OVADetailsSection: FC<DetailsSectionProps> = ({ data }) => {
  const { t } = useForkliftTranslation();
  const { provider } = data;

  if (!provider) return null;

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
          canPatch={false}
          helpContent={t(
            `URL of the NFS file share that serves the OVA., for example, 10.10.0.10:/ova`,
          )}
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

export default OVADetailsSection;
