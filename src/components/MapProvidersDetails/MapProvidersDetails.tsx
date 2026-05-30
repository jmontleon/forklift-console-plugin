import type { FC } from 'react';
import { useForkliftTranslation } from 'src/utils/i18n';

import { DetailsItem } from '@components/DetailItems/DetailItem';
import {
  ProviderModelGroupVersionKind,
  type V1beta1NetworkMap,
  type V1beta1StorageMap,
} from '@forklift-ui/types';
import { ResourceLink } from '@openshift-console/dynamic-plugin-sdk';
import { DescriptionList, DescriptionListGroup } from '@patternfly/react-core';
import {
  getMapDestinationProviderName,
  getMapDestinationProviderNamespace,
  getMapSourceProviderName,
  getMapSourceProviderNamespace,
} from '@utils/crds/maps/selectors';

type MapProvidersDetailsProps = {
  obj: V1beta1StorageMap | V1beta1NetworkMap;
};

const MapProvidersDetails: FC<MapProvidersDetailsProps> = ({ obj }) => {
  const { t } = useForkliftTranslation();

  const sourceProviderName = getMapSourceProviderName(obj);
  const destinationProviderName = getMapDestinationProviderName(obj);
  return (
    <DescriptionList>
      <DescriptionListGroup>
        <DetailsItem
          content={
            sourceProviderName ? (
              <ResourceLink
                groupVersionKind={ProviderModelGroupVersionKind}
                name={sourceProviderName}
                namespace={getMapSourceProviderNamespace(obj)}
              />
            ) : (
              t('None')
            )
          }
          title={t('Source provider')}
        />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <DetailsItem
          content={
            destinationProviderName ? (
              <ResourceLink
                groupVersionKind={ProviderModelGroupVersionKind}
                name={destinationProviderName}
                namespace={getMapDestinationProviderNamespace(obj)}
              />
            ) : (
              t('None')
            )
          }
          title={t('Target provider')}
        />
      </DescriptionListGroup>
    </DescriptionList>
  );
};

export default MapProvidersDetails;
