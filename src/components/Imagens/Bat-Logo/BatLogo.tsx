import { Image } from 'react-native';
import batLogo from '../../../../assets/bat-logo.png';

export default function BatLogo() {
  return (
    <>
        <Image source={batLogo} style={{marginBottom: 120}} />
    </>
  );
}