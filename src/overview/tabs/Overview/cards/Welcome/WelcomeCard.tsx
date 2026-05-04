import { type FC, useContext, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom-v5-compat';
import migrationIcon from 'src/components/images/resources/migration.svg';
import providerTypes from 'src/modules/Plans/views/create/constanats/providerTypes';
import { getResourceUrl } from 'src/modules/Providers/utils/helpers/getResourceUrl';
import { CreateOverviewContext } from 'src/overview/hooks/OverviewContext';
import { useIsDarkTheme } from 'src/utils/hooks/useIsDarkTheme';
import { ForkliftTrans, useForkliftTranslation } from 'src/utils/i18n';

import { getImages } from '@components/images/logos';
import { ProviderModelRef } from '@kubev2v/types';
import { useActiveNamespace, useFlag } from '@openshift-console/dynamic-plugin-sdk';
import {
  Card,
  CardBody,
  CardHeader,
  Content,
  ContentVariants,
  ExpandableSection,
  Flex,
  FlexItem,
  Split,
  SplitItem,
} from '@patternfly/react-core';
import { type ProviderType, TELEMETRY_EVENTS } from '@utils/analytics/constants';
import { useForkliftAnalytics } from '@utils/analytics/hooks/useForkliftAnalytics';
import { Namespace } from '@utils/constants';

const WelcomeCard: FC = () => {
  const { t } = useForkliftTranslation();
  const { trackEvent } = useForkliftAnalytics();
  const navigate = useNavigate();
  const isDarkTheme = useIsDarkTheme();
  const { data: { hideWelcomeCardByContext } = {}, setData } = useContext(CreateOverviewContext);
  const providerItems = providerTypes(isDarkTheme);
  const images = getImages(isDarkTheme);

  const providersListUrl = useMemo(() => {
    return getResourceUrl({
      namespaced: false,
      reference: ProviderModelRef,
    });
  }, []);
  const providersCreateUrl = `${providersListUrl}/~new`;

  const navigateToProvider = (type: ProviderType) => {
    trackEvent(TELEMETRY_EVENTS.OVERVIEW_WELCOME_PROVIDER_CLICKED, {
      providerType: type,
    });
    navigate(`${providersCreateUrl}?providerType=${type}`, {
      state: { providerType: type as keyof typeof providerItems },
    });
  };
  const [activeNamespace] = useActiveNamespace();
  const kubevirtInstalled = useFlag('KUBEVIRT_DYNAMIC');
  const namespaceURL =
    activeNamespace === Namespace.AllProjects ? 'all-namespaces' : `ns/${activeNamespace}`;

  const operatorHubURL = `/operatorhub/${namespaceURL}?keyword=kubevirt`;
  const virtualizationOverviewURL = `/k8s/${namespaceURL}/virtualization-overview`;
  return (
    <Card>
      <CardBody>
        <ExpandableSection
          toggleContent={
            <Content>
              <Content component={ContentVariants.h3}>{t('Welcome')}</Content>
            </Content>
          }
          isExpanded={!hideWelcomeCardByContext}
          onToggle={(_ev, isExpanded) => {
            setData({ hideWelcomeCardByContext: !isExpanded });
          }}
        >
          <Split>
            <SplitItem className="forklift-overview__welcome-left">
              <img alt="" src={migrationIcon} />
            </SplitItem>
            <SplitItem className="forklift-overview__welcome-right">
              <Flex direction={{ default: 'column' }} spacer={{ default: 'spacerMd' }}>
                <FlexItem>
                  <Content className="forklift-overview__welcome-text">
                    <ForkliftTrans>
                      Migration Toolkit for Virtualization (MTV) migrates virtual machines at scale
                      to{' '}
                      <Link to={kubevirtInstalled ? virtualizationOverviewURL : operatorHubURL}>
                        Red Hat OpenShift Virtualization
                      </Link>
                      . This allows organizations to more easily access workloads running on virtual
                      machines while developing new cloud-native applications.
                    </ForkliftTrans>
                  </Content>
                </FlexItem>
                <FlexItem>
                  <Content className="forklift-overview__welcome-text">
                    <ForkliftTrans>You can migrate virtual machines from:</ForkliftTrans>
                  </Content>
                </FlexItem>
                <FlexItem>
                  <div className="forklift-overview__welcome-tiles">
                    <Card
                      isCompact
                      isClickable
                      className="vmware-tile"
                      onClick={() => {
                        navigateToProvider(providerItems.vsphere.key);
                      }}
                    >
                      <CardHeader><img alt="" src={images.vmwareImg} /></CardHeader>
                      <CardBody>{providerItems.vsphere.title}</CardBody>
                    </Card>
                    <Card
                      isCompact
                      isClickable
                      onClick={() => {
                        navigateToProvider(providerItems.ova.key);
                      }}
                    >
                      <CardHeader><img alt="" src={images.ovaImg} /></CardHeader>
                      <CardBody>{providerItems.ova.title}</CardBody>
                    </Card>
                    <Card
                      isCompact
                      isClickable
                      onClick={() => {
                        navigateToProvider(providerItems.openstack.key);
                      }}
                    >
                      <CardHeader><img alt="" src={images.openstackImg} /></CardHeader>
                      <CardBody>{providerItems.openstack.title}</CardBody>
                    </Card>
                    <Card
                      isCompact
                      isClickable
                      onClick={() => {
                        navigateToProvider(providerItems.ovirt.key);
                      }}
                    >
                      <CardHeader><img alt="" src={images.redhatImg} /></CardHeader>
                      <CardBody>{providerItems.ovirt.title}</CardBody>
                    </Card>
                    <Card
                      isCompact
                      isClickable
                      onClick={() => {
                        navigateToProvider(providerItems.openshift.key);
                      }}
                    >
                      <CardHeader><img alt="" src={images.openshiftImg} /></CardHeader>
                      <CardBody>{providerItems.openshift.title}</CardBody>
                    </Card>
                  </div>
                </FlexItem>
              </Flex>
            </SplitItem>
          </Split>
        </ExpandableSection>
      </CardBody>
    </Card>
  );
};

export default WelcomeCard;
