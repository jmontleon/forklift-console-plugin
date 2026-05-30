import type { FC } from 'react';
import { DetailsItem } from 'src/components/DetailItems/DetailItem';
import { CredentialsDetailsItem } from 'src/providers/details/components/DetailsSection/components/CredentialsDetailsItem';
import { ExternalManagementLinkDetailsItem } from 'src/providers/details/components/DetailsSection/components/ExternalManagementLinkDetailsItem';
import { TypeDetailsItem } from 'src/providers/details/components/DetailsSection/components/TypeDetailsItem';
import { URLDetailsItem } from 'src/providers/details/components/DetailsSection/components/URLDetailsItem';
import { getVSphereProviderWebUILink } from 'src/providers/details/components/DetailsSection/utils/getVSphereProviderWebUILink';
import { ForkliftTrans, useForkliftTranslation } from 'src/utils/i18n';

import CreatedAtDetailsItem from '@components/DetailItems/CreatedAtDetailItem';
import NameDetailsItem from '@components/DetailItems/NameDetailItem';
import NamespaceDetailsItem from '@components/DetailItems/NamespaceDetailItem';
import OwnerDetailsItem from '@components/DetailItems/OwnerDetailItem';
import type { VSphereProvider } from '@forklift-ui/types';
import { DescriptionList, DescriptionListGroup } from '@patternfly/react-core';

import type { DetailsSectionProps } from './utils/types';
import { VDDKDetailsItem } from './VDDKDetailsItem';
const VSphereDetailsSection: FC<DetailsSectionProps> = ({ data }) => {
  const { t } = useForkliftTranslation();
  const { inventory, permissions, provider } = data;

  if (!provider || !permissions) return null;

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
        <DetailsItem
          testId="product-detail-item"
          title={t('Product')}
          content={
            (inventory as VSphereProvider)?.product || (
              <span className="text-muted">{t('Empty')}</span>
            )
          }
          helpContent={t(`VMware only: vSphere product name.`)}
          crumbs={['Inventory', 'providers', provider.spec?.type ?? '', '[UID]']}
        />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <NameDetailsItem resource={provider} />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <ExternalManagementLinkDetailsItem
          resource={provider}
          canPatch={permissions.canPatch}
          webUILinkText={t(`VMware vSphere UI`)}
          webUILink={getVSphereProviderWebUILink(provider)}
        />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <URLDetailsItem
          resource={provider}
          canPatch={permissions.canPatch}
          helpContent={
            <ForkliftTrans>
              URL of the API endpoint of the vCenter on which the source VM is mounted. Ensure that
              the URL includes the sdk path, usually <strong>/sdk</strong>.<br />
              <br />
              For example: <strong>https://vCenter-host-example.com/sdk</strong>.<br />
              <br />
              If a certificate for FQDN is specified, the value of this field needs to match the FQDN
              in the certificate.
            </ForkliftTrans>
          }
        />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <NamespaceDetailsItem resource={provider} />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <CredentialsDetailsItem resource={provider} />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <CreatedAtDetailsItem resource={provider} />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <OwnerDetailsItem resource={provider} />
      </DescriptionListGroup>
      <DescriptionListGroup>
        <VDDKDetailsItem resource={provider} canPatch={permissions.canPatch} />
      </DescriptionListGroup>
    </DescriptionList>
  );
};

export default VSphereDetailsSection;
