import {
  chart_color_blue_100 as blue100,
  chart_color_blue_300 as blue300,
  chart_color_gold_400 as gold400,
  t_temp_dev_tbd as bgDark400 /* CODEMODS: you should update this color token, original v5 token was global_BackgroundColor_dark_400 */,
  t_temp_dev_tbd as color400 /* CODEMODS: you should update this color token, original v5 token was global_Color_400 */,
  t_temp_dev_tbd as lightDark /* CODEMODS: you should update this color token, original v5 token was global_icon_Color_light_dark */,
  t_temp_dev_tbd as black400 /* CODEMODS: you should update this color token, original v5 token was global_palette_black_400 */,
  t_temp_dev_tbd as black500 /* CODEMODS: you should update this color token, original v5 token was global_palette_black_500 */,
  t_temp_dev_tbd as red100 /* CODEMODS: you should update this color token, original v5 token was global_palette_red_100 */,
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
