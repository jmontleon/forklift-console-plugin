import type { FC } from 'react';

import { PageSection, PageSectionTypes, Title } from '@patternfly/react-core';
import { useForkliftTranslation } from '@utils/i18n';

import CreateStorageMapForm from './CreateStorageMapForm';

const StorageMapCreatePage: FC = () => {
  const { t } = useForkliftTranslation();

  return (
    <>
      <PageSection variant="secondary">
        <Title headingLevel="h2">{t('Create storage map')}</Title>
      </PageSection>

      <PageSection
        hasOverflowScroll
        variant="secondary"
        type={PageSectionTypes.default}
      >
        <CreateStorageMapForm />
      </PageSection>
    </>
  );
};

export default StorageMapCreatePage;
