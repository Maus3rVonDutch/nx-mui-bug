
import styles from './ui-lib1.module.css';
import { useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';

export function UiLib1() {
    const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down('md'));
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <div className={styles['container']}>
      <h1>Welcome to UiLib1!</h1>
      {isMobile && <p>You are on a mobile device</p>}
      {isSmall && !isMobile && <p>You are on a small device</p>}
    </div>
  );
}

export default UiLib1;



