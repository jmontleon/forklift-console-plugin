import type { FC } from 'react';
import type { ProviderData } from 'src/modules/Providers/utils/types/ProviderData';

import SectionHeading from '@components/headers/SectionHeading';
import { DescriptionList, DescriptionListGroup, PageSection } from '@patternfly/react-core';
import { useForkliftTranslation } from '@utils/i18n';

import { SecretDetailsItem } from './SecretDetailsItem';

type SecretsSectionProps = {
  data: ProviderData;
};

const SecretsSection: FC<SecretsSectionProps> = ({ data }) => {
  const { t } = useForkliftTranslation();
  const { provider } = data;

  return (
    <PageSection variant="secondary" className="forklift-page-section">
      <SectionHeading text={t('Secrets')} />
      <DescriptionList>
        <DescriptionListGroup>
          <SecretDetailsItem resource={provider} />
        </DescriptionListGroup>
      </DescriptionList>
    </PageSection>
  );
};

export default SecretsSection;
