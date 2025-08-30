import React from 'react';
import type { PropsWithChildren } from 'react';
import { Image } from 'react-native';

// Icons
import cross from '../../assets/icons/cross.png';
import pencil from '../../assets/icons/pencil.png';
import circle from '../../assets/icons/circle.png';

type IconsProps = PropsWithChildren<{
  name: String;
}>;
const Icons = ({ name }: IconsProps) => {
  switch (name) {
    case 'circle':
      return <Image source={circle} style={{ height: 60, width: 60 }} />;
    case 'cross':
      return <Image source={cross} style={{ height: 60, width: 60 }} />;

    default:
      return <Image source={pencil} style={{ height: 0, width: 0 }} />;
  }
};

export default Icons;
