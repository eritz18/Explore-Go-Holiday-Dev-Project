import React from 'react';
import { Text as RNText } from 'react-native';

export const Text = React.forwardRef((props, ref) => <RNText ref={ref} maxFontSizeMultiplier={1.25} {...props} />);
export default Text;
