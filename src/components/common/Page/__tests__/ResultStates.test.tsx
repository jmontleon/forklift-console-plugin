import { cleanup, fireEvent, render } from '@testing-library/react';

import { NoResultsMatchFilter } from '../PageStates';

afterEach(cleanup);

test('NoResultsMatchFilter', () => {
  const clear = jest.fn();
  const { asFragment, getByText } = render(<NoResultsMatchFilter clearAllFilters={clear} />);
  const firstRender = asFragment();

  expect(firstRender).toMatchSnapshot();

  fireEvent.click(getByText('Clear all filters'));

  expect(clear).toBeCalledTimes(1);
});
