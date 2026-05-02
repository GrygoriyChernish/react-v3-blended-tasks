import { SyncLoader } from 'react-spinners';
import style from './Loader.module.css';

export default function Loader() {
  return (
    <div className={style.backdrop}>
      <SyncLoader color="#387741cc" />
    </div>
  );
}
