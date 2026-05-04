import {
  chart_color_blue_100 as blue100,
  chart_color_blue_300 as blue300,
  chart_color_teal_400 as gold400,
  t_global_background_color_600 as bgDark400,
  t_global_text_color_400 as color400,
  t_global_icon_color_subtle as lightDark,
  t_color_gray_30 as black400,
  t_color_gray_40 as black500,
  t_color_red_orange_60 as red100,
} from '@patternfly/react-tokens';

export const ChartColors = {
  Archived: color400.value,
  Canceled: black400.value,
  CannotStart: gold400.value,
  Completed: blue300.value,
  Empty: lightDark.value,
  Executing: blue100.value,
  Failure: red100.value,
  Incomplete: red100.value,
  NotStarted: bgDark400.value,
  Paused: gold400.value,
  Success: '#0066CC',
  Unknown: black500.value,
};
