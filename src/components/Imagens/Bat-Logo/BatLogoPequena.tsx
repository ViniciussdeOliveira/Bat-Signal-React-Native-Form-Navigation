import React from 'react';
import { Image } from 'react-native';
import batLogo from '../../../../assets/bat-logo-pequena.png';

export function BatLogoPequena() {
  return (
    <>
        <Image source={batLogo} style={{position: 'relative', top: 50, right: 110,}} />
    </>
  );
}