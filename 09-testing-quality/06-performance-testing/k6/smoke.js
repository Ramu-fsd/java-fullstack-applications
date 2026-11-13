import http from 'k6/http';
import {check,sleep} from 'k6';
export const options={vus:1,iterations:5,thresholds:{http_req_failed:['rate<0.01'],http_req_duration:['p(95)<500']}};
export default function(){const base=__ENV.BASE_URL||'http://localhost:8080';const res=http.get(`${base}/actuator/health`);check(res,{'health endpoint returns 200':r=>r.status===200});sleep(1);}
