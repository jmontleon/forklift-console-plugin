import type { FC } from 'react';

import { PageSection, PageSectionTypes, Title } from '@patternfly/react-core';
import { useForkliftTranslation } from '@utils/i18n';

import CreatePlanWizard from './CreatePlanWizard';

const PlanCreatePage: FC = () => {
  const { t } = useForkliftTranslation();

  return (
    <>
      <PageSection variant="secondary">
        <Title headingLevel="h2">{t('Create migration plan')}</Title>
      </PageSection>

      <PageSection
        hasOverflowScroll
        variant="secondary"
        type={PageSectionTypes.wizard}
      >
        <CreatePlanWizard />
      </PageSection>
    </>
  );
};

export default PlanCreatePage;
