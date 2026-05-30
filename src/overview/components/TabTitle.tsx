import { Button, ButtonVariant, Tooltip } from '@patternfly/react-core';
import { HelpIcon } from '@patternfly/react-icons';

const TabTitle = ({ helpContent, title }: { helpContent: string; title: string }) => (
  <>
    {title}{' '}
    <Tooltip content={helpContent}>
      <Button
        icon={<HelpIcon />}
        variant={ButtonVariant.plain}
        className="pf-v6-u-px-xs"
      />
    </Tooltip>
  </>
);

export default TabTitle;
