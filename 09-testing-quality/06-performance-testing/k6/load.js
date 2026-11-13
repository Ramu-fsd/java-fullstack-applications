import http from 'k6/http';
import {check,sleep} from 'k6';
export const options={
 stages:[{duration:'1m',target:10},{duration:'3m',target:10},{duration:'1m',target:30},{duration:'2m',target:30},{duration:'1m',target:0}],
 thresholds:{http_req_failed:['rate<0.01'],http_req_duration:['p(95)<800','p(99)<1500']}
};
export default function(){const base=__ENV.BASE_URL||'http://localhost:8080';const res=http.get(`${base}/actuator/health`);check(res,{'status is 200':r=>r.status===200});sleep(1);}
