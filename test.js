import http from 'k6/http';
import { sleep, check } from 'k6';

export let options = {
  vus: 10,       // 10 user bersamaan
  duration: '5s' // selama 5 detik
};

export default function () {
  const res = http.get('http://127.0.0.1:5500/index.html');

  check(res, {
    'status 200': (r) => r.status === 200,
  });

  sleep(1);
}
