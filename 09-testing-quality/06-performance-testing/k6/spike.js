import http from 'k6/http';
import {check} from 'k6';
export const options={stages:[{duration:'30s',target:5},{duration:'15s',target:80},{duration:'1m',target:80},{duration:'15s',target:5},{duration:'30s',target:0}]};
export default function(){const base=__ENV.BASE_URL||'http://localhost:8080';const r=http.get(`${base}/actuator/health`);check(r,{'health endpoint returns 200':x=>x.status===200});}
