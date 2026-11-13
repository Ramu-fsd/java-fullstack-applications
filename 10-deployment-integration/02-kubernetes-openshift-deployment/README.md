# Kubernetes and OpenShift deployment lab

## Kubernetes
Review image references and create the secret using your approved workflow, then:
```bash
kubectl apply -f base/namespace.yaml
kubectl apply -f base/configmap.yaml
kubectl apply -f base/api-deployment.yaml
kubectl apply -f base/api-service.yaml
kubectl apply -f base/api-hpa.yaml
kubectl rollout status deployment/portfolio-api -n portfolio-app
kubectl get pods,svc,hpa -n portfolio-app
```

## OpenShift
The deployment uses non-root and restricted capabilities compatible with common restricted container policies, but validate against your cluster SCC and image UID requirements. Apply the Route after the Service exists:
```bash
oc apply -f openshift/route.yaml
oc get route -n portfolio-app
```

Do not expose database credentials in ConfigMaps. For production, integrate Vault/External Secrets or the platform's approved secret provider.
