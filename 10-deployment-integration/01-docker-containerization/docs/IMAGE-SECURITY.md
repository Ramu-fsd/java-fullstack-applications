# Container image security checklist

- [ ] Multi-stage build keeps build tools out of runtime.
- [ ] Runtime runs as non-root.
- [ ] Base images are pinned and regularly patched.
- [ ] Image scanner reports are reviewed.
- [ ] No secrets are embedded in image layers.
- [ ] Container runs with minimal Linux capabilities.
- [ ] Read-only root filesystem and writable temp paths are considered.
- [ ] CPU/memory limits are set by the orchestrator.
- [ ] SBOM and provenance are published with the artifact.
