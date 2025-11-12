import React from 'react';
import { Input, InputProps } from '../Input/Input';
import { appStyles } from '../../styles/appStyles';

interface InputDemoProps extends InputProps {
  title: string;
}

export const InputDemo: React.FC<InputDemoProps> = ({
  title,
  ...inputProps
}) => {
  return (
    <div style={appStyles.inputGroup}>
      <h3 style={appStyles.inputLabel}>{title}</h3>
      <Input {...inputProps} />
    </div>
  );
};
