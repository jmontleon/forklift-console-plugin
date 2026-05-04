import type { FC } from 'react';

import { PageSection, PageSectionTypes, Title } from '@patternfly/react-core';
import { useForkliftTranslation } from '@utils/i18n';

import CreateNetworkMapForm from './CreateNetworkMapForm';

const NetworkMapCreatePage: FC = () => {
  const { t } = useForkliftTranslation();

  return (
    <>
      <PageSection variant="secondary">
        <Title headingLevel="h2">{t('Create network map')}</Title>
      </PageSection>

      <PageSection
        hasOverflowScroll
        variant="secondary"
        type={PageSectionTypes.default}
      >
        <CreateNetworkMapForm />
      </PageSection>
    </>
  );
};

export default NetworkMapCreatePage;
